Get-ChildItem -Path "c:\Users\Administrator\Projects\ExpatFinanceApp\frontend\src" -Recurse -Include *.tsx | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $content = $content -replace 'hover:bg-orange-600', 'hover:bg-blue-700'
    $content = $content -replace 'hover:bg-orange-500', 'hover:bg-blue-600'
    Set-Content -Path $_.FullName -Value $content -NoNewline
}
Write-Host "DONE"
