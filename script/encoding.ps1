# $TargetDir = "../mod"
$TargetDir = "C:\Users\oO\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\pdx_167995\2fb554f0-e250-11f1-83e4-9f01921f17cd"

Get-ChildItem -Path $TargetDir -File -Recurse -Filter "*.txt" | ForEach-Object {
    (Get-Content -LiteralPath $_.FullName -Raw) | Set-Content -LiteralPath $_.FullName -Encoding UTF8BOM -NoNewline
}

Get-ChildItem -Path $TargetDir -File -Recurse -Filter "*.yml" | ForEach-Object {
    (Get-Content -LiteralPath $_.FullName -Raw) | Set-Content -LiteralPath $_.FullName -Encoding UTF8BOM -NoNewline
}

Get-ChildItem -Path $TargetDir -File -Recurse | 
% { $utf8bom = '239 187' -eq (get-content $_.fullname -AsByteStream)[0..1]
    [pscustomobject]@{name=$_.name; utf8bom=$utf8bom} }