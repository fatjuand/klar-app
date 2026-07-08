import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const dateStr = searchParams.get('appointment_date')

  if (!dateStr) {
    return NextResponse.json({ error: 'appointment_date is required' }, { status: 400 })
  }

  const appointmentDate = new Date(dateStr + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const daysRemaining = Math.ceil((appointmentDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  // Determine phase
  let phase
  if (daysRemaining <= 0) {
    phase = { id: 'past', name: 'Cita pasada', description: 'Tu cita ya ocurrió. Actualiza la fecha si tienes una nueva.', color: 'critical' }
  } else if (daysRemaining <= 7) {
    phase = { id: 'final', name: 'Última semana', description: 'Es hora de verificar que TODO está listo. No dejes nada para el último día.', color: 'critical' }
  } else if (daysRemaining <= 21) {
    phase = { id: 'preparation', name: 'Fase de preparación', description: 'Reúne documentos finales y verifica cada item de tu checklist.', color: 'warning' }
  } else if (daysRemaining <= 60) {
    phase = { id: 'active', name: 'Fase activa', description: 'Estás en el rango ideal para abrir la cuenta bloqueada y reunir documentos.', color: 'info' }
  } else {
    phase = { id: 'early', name: 'Planificación temprana', description: 'Tienes tiempo. Enfócate en documentos que tardan (apostilla, traducción, certificado idioma).', color: 'success' }
  }

  // Generate milestones relative to appointment date
  const milestones = [
    {
      id: 'titulo',
      title: 'Verificar reconocimiento de título',
      description: 'Confirmar en Anabin que tu universidad tiene status H+',
      days_before: 90,
      is_critical: true,
      tip: 'Si necesitas evaluación por la KMK (= Conferencia de Ministros de Educación), puede tomar 2-4 semanas adicionales',
    },
    {
      id: 'idioma',
      title: 'Tener certificado de idioma listo',
      description: 'Alemán A1 o inglés B2 certificado y vigente',
      days_before: 60,
      is_critical: true,
      tip: 'El examen Goethe A1 se puede preparar en 2-3 meses',
    },
    {
      id: 'documentos',
      title: 'Documentos base completos',
      description: 'Pasaporte vigente, título apostillado, traducción jurada, CV, foto',
      days_before: 45,
      is_critical: true,
      tip: 'La apostilla puede tardar 2+ semanas. Empieza por ella.',
    },
    {
      id: 'cuenta',
      title: 'Abrir cuenta bloqueada',
      description: 'Expatrio o Fintiba — transferir mín. €12.100',
      days_before: 21,
      is_critical: true,
      tip: 'En Colombia debes ir al banco físicamente. Planifica con anticipación.',
    },
    {
      id: 'seguro',
      title: 'Contratar seguro médico de viaje',
      description: 'Cobertura mínima €30.000, que cubra Alemania',
      days_before: 14,
      is_critical: true,
      tip: 'Verifica que la fecha de inicio cubra desde tu llegada a Alemania.',
    },
    {
      id: 'carpeta',
      title: 'Preparar carpeta completa',
      description: 'Imprimir TODO: originales + copias. Verificar Lista A y Lista B.',
      days_before: 7,
      is_critical: true,
      tip: 'Revisa la checklist de Klar el día anterior — NO el mismo día.',
    },
    {
      id: 'formulario',
      title: 'Formulario de solicitud firmado',
      description: 'Descargar de la web oficial, llenar y firmar a mano',
      days_before: 5,
      is_critical: true,
      tip: 'Usa la versión más reciente del formulario (la embajada rechaza versiones viejas)',
    },
    {
      id: 'revision_final',
      title: 'Revisión final de documentos',
      description: 'Última verificación: ¿foto biométrica? ¿formulario firmado? ¿comprobante cuenta? ¿seguro?',
      days_before: 1,
      is_critical: true,
      tip: 'Haz la revisión la noche anterior. Pon todo en un sobre/carpeta en el orden de la checklist.',
    },
  ].map(m => {
    const targetDate = new Date(appointmentDate)
    targetDate.setDate(targetDate.getDate() - m.days_before)
    const targetStr = targetDate.toISOString().split('T')[0]
    const daysUntilMilestone = Math.ceil((targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    return {
      ...m,
      target_date: targetStr,
      is_overdue: daysUntilMilestone < 0,
      is_upcoming: daysUntilMilestone >= 0 && daysUntilMilestone <= 7,
    }
  })

  // Generate alerts
  const alerts: { type: string; icon: string; message: string }[] = []

  if (daysRemaining <= 0) {
    alerts.push({ type: 'critical', icon: '⚠️', message: 'Tu cita ya pasó. Si necesitas reprogramar, actualiza la fecha.' })
  } else if (daysRemaining <= 3) {
    alerts.push({ type: 'critical', icon: '🚨', message: `¡Tu cita es en ${daysRemaining} día${daysRemaining > 1 ? 's' : ''}! Verifica que tienes TODOS los documentos listos.` })
  } else if (daysRemaining <= 7) {
    alerts.push({ type: 'warning', icon: '⏰', message: `Tu cita es esta semana (${daysRemaining} días). Haz tu revisión final ahora.` })
  }

  const overdueMilestones = milestones.filter(m => m.is_overdue)
  if (overdueMilestones.length > 0 && daysRemaining > 0) {
    const overdueNames = overdueMilestones.map(m => m.title).join(', ')
    alerts.push({ type: 'warning', icon: '📋', message: `Tienes ${overdueMilestones.length} tarea${overdueMilestones.length > 1 ? 's' : ''} atrasada${overdueMilestones.length > 1 ? 's' : ''}: ${overdueNames}. Revisa tu hoja de ruta para completarla${overdueMilestones.length > 1 ? 's' : ''}.` })
  }

  if (daysRemaining > 30 && daysRemaining <= 60) {
    alerts.push({ type: 'info', icon: '💡', message: 'Buen momento para abrir tu cuenta bloqueada y reunir documentos que tardan.' })
  }

  if (daysRemaining > 60) {
    alerts.push({ type: 'success', icon: '✅', message: 'Tienes tiempo. Enfócate en los documentos que más tardan: apostilla y certificado de idioma.' })
  }

  // Determine next action
  let next_action
  const nextMilestone = milestones.find(m => !m.is_overdue)
  if (nextMilestone) {
    next_action = {
      title: nextMilestone.title,
      description: nextMilestone.tip,
      urgency: nextMilestone.is_upcoming ? 'high' : 'medium',
    }
  } else {
    next_action = {
      title: 'Revisión final',
      description: 'Todos tus hitos están al día. Asegúrate de revisar la checklist completa.',
      urgency: 'low',
    }
  }

  return NextResponse.json({
    appointment_date: dateStr,
    days_remaining: daysRemaining,
    phase,
    milestones,
    alerts,
    next_action,
  })
}
