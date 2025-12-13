from pathlib import Path
from PyPDF2 import PdfReader

pdf_path = Path('Frontend Developer Task.pdf')
output_path = pdf_path.with_suffix('.txt')

reader = PdfReader(str(pdf_path))
text = []
for page in reader.pages:
    text.append(page.extract_text() or '')

output_path.write_text('\n\n'.join(text), encoding='utf-8')
print(f'Wrote {output_path}')
