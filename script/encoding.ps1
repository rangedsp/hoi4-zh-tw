$TargetDir = "../mod"

Get-ChildItem -Path $TargetDir -File -Recurse | ForEach-Object {
    Get-Content -Path $_.FullName -Raw | 
    Set-Content -Path $_.FullName -Encoding UTF8BOM
}