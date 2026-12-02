$TargetDir = "../mod"

Get-ChildItem -Path $TargetDir -File -Recurse -Filter "*.txt" | ForEach-Object {
    (Get-Content -LiteralPath $_.FullName -Raw) | Set-Content -LiteralPath $_.FullName -Encoding UTF8BOM -NoNewline
}