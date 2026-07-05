"""Timeline engine — generates personalized timeline with alerts based on appointment date.

Generates countdown milestones and proactive warnings so the user
never arrives unprepared.
"""

from datetime import date, timedelta


def generate_timeline(appointment_date: date, today: date | None = None) -> dict:
    """Generate a personalized timeline based on embassy appointment date.

    Args:
        appointment_date: Date of the embassy appointment.
        today: Override for testing (defaults to today).

    Returns:
        Timeline with milestones, alerts, and countdown info.
    """
    if today is None:
        today = date.today()

    days_remaining = (appointment_date - today).days

    milestones = _generate_milestones(appointment_date, today)
    alerts = _generate_alerts(appointment_date, today, days_remaining)
    phase = _get_current_phase(days_remaining)

    return {
        "appointment_date": appointment_date.isoformat(),
        "days_remaining": days_remaining,
        "phase": phase,
        "milestones": milestones,
        "alerts": alerts,
        "next_action": _get_next_action(days_remaining),
    }


def _get_current_phase(days_remaining: int) -> dict:
    """Determine which phase of the process the user is in."""
    if days_remaining > 60:
        return {
            "id": "preparation",
            "name": "Preparación",
            "description": "Tiempo suficiente. Enfócate en documentos y cuenta bloqueada.",
            "color": "success",
        }
    elif days_remaining > 30:
        return {
            "id": "active",
            "name": "Fase activa",
            "description": "Es momento de tener todo listo. No dejes nada para después.",
            "color": "warning",
        }
    elif days_remaining > 7:
        return {
            "id": "final",
            "name": "Recta final",
            "description": "Verifica cada documento. Imprime copias. Prepara tu carpeta.",
            "color": "critical",
        }
    elif days_remaining > 0:
        return {
            "id": "countdown",
            "name": "Cuenta regresiva",
            "description": "Tu cita es esta semana. Revisa la checklist completa HOY.",
            "color": "critical",
        }
    else:
        return {
            "id": "past",
            "name": "Cita pasada",
            "description": "Tu cita ya fue. Ahora a esperar la resolución.",
            "color": "info",
        }


def _generate_milestones(appointment_date: date, today: date) -> list[dict]:
    """Generate key milestones leading up to the appointment."""
    milestones = [
        {
            "id": "open_blocked_account",
            "title": "Abrir cuenta bloqueada",
            "description": "Abre tu Sperrkonto en Expatrio/Fintiba. Tarda 3-5 días hábiles.",
            "target_date": (appointment_date - timedelta(days=30)).isoformat(),
            "days_before": 30,
            "is_critical": True,
            "tip": "No lo hagas antes de tener cita confirmada — el dinero queda congelado.",
        },
        {
            "id": "get_insurance",
            "title": "Contratar seguro médico",
            "description": "Seguro de viaje con cobertura desde tu fecha de llegada.",
            "target_date": (appointment_date - timedelta(days=21)).isoformat(),
            "days_before": 21,
            "is_critical": True,
            "tip": "DR-Walter, MAWISTA o Care Concept — aceptados por embajadas.",
        },
        {
            "id": "prepare_translations",
            "title": "Traducciones juradas listas",
            "description": "Todos los documentos traducidos por traductor certificado.",
            "target_date": (appointment_date - timedelta(days=21)).isoformat(),
            "days_before": 21,
            "is_critical": True,
            "tip": "Pide con tiempo — los traductores suelen tener 1-2 semanas de espera.",
        },
        {
            "id": "biometric_photo",
            "title": "Foto biométrica",
            "description": "3.5x4.5cm, fondo blanco, sin lentes, menos de 6 meses.",
            "target_date": (appointment_date - timedelta(days=14)).isoformat(),
            "days_before": 14,
            "is_critical": True,
            "tip": "NO es la foto tamaño pasaporte colombiano (3x4). Debe ser 3.5x4.5.",
        },
        {
            "id": "fill_form",
            "title": "Llenar formulario de solicitud",
            "description": "Descargar versión actualizada del sitio oficial y completar.",
            "target_date": (appointment_date - timedelta(days=7)).isoformat(),
            "days_before": 7,
            "is_critical": True,
            "tip": "Firmarlo el día de la cita o un día antes. Fecha de firma = día de cita.",
        },
        {
            "id": "print_all",
            "title": "Imprimir TODO",
            "description": "Originales + 2 copias de cada documento. Organizados en carpeta.",
            "target_date": (appointment_date - timedelta(days=3)).isoformat(),
            "days_before": 3,
            "is_critical": True,
            "tip": "Lleva documentos extra por si acaso: extractos bancarios, cartas laborales.",
        },
        {
            "id": "final_check",
            "title": "Revisión final de checklist",
            "description": "Revisa la checklist completa de Klar. Ambas listas: A y B.",
            "target_date": (appointment_date - timedelta(days=1)).isoformat(),
            "days_before": 1,
            "is_critical": True,
            "tip": "Hazlo la noche anterior. NO el mismo día de la cita.",
        },
    ]

    # Mark completed based on date
    for m in milestones:
        target = date.fromisoformat(m["target_date"])
        m["is_overdue"] = today > target
        m["is_upcoming"] = 0 <= (target - today).days <= 7

    return milestones


def _generate_alerts(appointment_date: date, today: date, days_remaining: int) -> list[dict]:
    """Generate proactive alerts based on timing."""
    alerts = []

    if days_remaining <= 0:
        alerts.append({
            "type": "info",
            "icon": "⏳",
            "message": "Tu cita ya pasó. Tiempo promedio de resolución: 6-12 semanas.",
        })
        return alerts

    if days_remaining <= 3:
        alerts.append({
            "type": "critical",
            "icon": "🚨",
            "message": f"Tu cita es en {days_remaining} día{'s' if days_remaining != 1 else ''}. ¿Revisaste la checklist COMPLETA?",
        })
        alerts.append({
            "type": "critical",
            "icon": "📸",
            "message": "¿Ya tienes la foto biométrica 3.5x4.5? SIN ESTO TE DEVUELVEN.",
        })

    elif days_remaining <= 7:
        alerts.append({
            "type": "warning",
            "icon": "⚠️",
            "message": f"Tu cita es en {days_remaining} días. Imprime todos los documentos AHORA.",
        })
        alerts.append({
            "type": "warning",
            "icon": "📋",
            "message": "¿Ya llenaste el formulario de solicitud? Descarga la versión más reciente.",
        })

    elif days_remaining <= 14:
        alerts.append({
            "type": "warning",
            "icon": "📸",
            "message": "Saca tu foto biométrica esta semana. 3.5x4.5cm, fondo blanco.",
        })
        if days_remaining <= 10:
            alerts.append({
                "type": "info",
                "icon": "💰",
                "message": "Verifica que tu cuenta bloqueada muestre el saldo correcto en el PDF.",
            })

    elif days_remaining <= 30:
        alerts.append({
            "type": "info",
            "icon": "🏦",
            "message": "Si no has abierto la cuenta bloqueada, hazlo YA. Tarda 3-5 días.",
        })
        alerts.append({
            "type": "info",
            "icon": "🏥",
            "message": "Contrata tu seguro médico de viaje. Debe cubrir desde la fecha de llegada.",
        })

    elif days_remaining <= 45:
        alerts.append({
            "type": "info",
            "icon": "📄",
            "message": "Buen momento para enviar documentos a traducir (jurada). Toma 1-2 semanas.",
        })

    else:
        alerts.append({
            "type": "success",
            "icon": "✅",
            "message": f"Tienes {days_remaining} días. Tiempo suficiente para preparar todo con calma.",
        })

    return alerts


def _get_next_action(days_remaining: int) -> dict:
    """Suggest the single most important action right now."""
    if days_remaining <= 0:
        return {
            "title": "Esperar resolución",
            "description": "La embajada procesa tu solicitud. 6-12 semanas promedio.",
            "urgency": "low",
        }
    elif days_remaining <= 3:
        return {
            "title": "Revisa la checklist completa AHORA",
            "description": "Lista A (portal de citas) + Lista B (expediente). Imprime copias.",
            "urgency": "critical",
        }
    elif days_remaining <= 7:
        return {
            "title": "Imprime todos los documentos",
            "description": "Originales + 2 copias. Organiza en carpeta. Firma el formulario.",
            "urgency": "high",
        }
    elif days_remaining <= 14:
        return {
            "title": "Saca la foto biométrica",
            "description": "3.5x4.5cm, fondo blanco, sin lentes. Lleva 2 copias.",
            "urgency": "high",
        }
    elif days_remaining <= 30:
        return {
            "title": "Abre tu cuenta bloqueada",
            "description": "Expatrio o Fintiba. Monto 2026: €11.904. Tarda 3-5 días.",
            "urgency": "medium",
        }
    else:
        return {
            "title": "Prepara tus documentos base",
            "description": "Apostilla, traducciones, certificado de idioma. Lo que más tarda primero.",
            "urgency": "low",
        }
