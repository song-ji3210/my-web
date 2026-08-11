"""生成一期 Mock 占位图片：logo.png / qrcode-wechat.jpg / og-image.png"""
import math
import os
import random

from PIL import Image, ImageDraw, ImageFilter, ImageFont

BASE = os.path.join(os.path.dirname(__file__), '..', 'apps', 'web', 'public', 'images')
os.makedirs(BASE, exist_ok=True)

BG = (8, 8, 12)
WARM = (212, 165, 116)
COOL = (94, 234, 212)
TEXT = (228, 228, 231)


def find_font(size):
    candidates = [
        '/System/Library/Fonts/PingFang.ttc',
        '/System/Library/Fonts/STHeiti Light.ttc',
        '/System/Library/Fonts/Hiragino Sans GB.ttc',
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except Exception:
                continue
    return ImageFont.load_default()


def radial_glow(size, center, radius, color, alpha=160):
    glow = Image.new('RGBA', size, (0, 0, 0, 0))
    d = ImageDraw.Draw(glow)
    steps = 24
    for i in range(steps, 0, -1):
        r = radius * i / steps
        a = int(alpha * (1 - i / steps) ** 2)
        d.ellipse(
            [center[0] - r, center[1] - r, center[0] + r, center[1] + r],
            fill=color + (a,),
        )
    return glow


def make_logo():
    size = 512
    img = Image.new('RGBA', (size, size), BG + (255,))
    img.alpha_composite(radial_glow((size, size), (size * 0.3, size * 0.35), 200, WARM))
    img.alpha_composite(radial_glow((size, size), (size * 0.72, size * 0.68), 190, COOL))
    d = ImageDraw.Draw(img)
    d.ellipse([24, 24, size - 24, size - 24], outline=(255, 255, 255, 40), width=3)
    font = find_font(240)
    d.text((size / 2, size / 2 - 8), '陈', font=font, fill=TEXT, anchor='mm')
    mask = Image.new('L', (size, size), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, size, size], fill=255)
    out = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    out.save(os.path.join(BASE, 'logo.png'))


def make_qrcode():
    size = 512
    img = Image.new('RGB', (size, size), (255, 255, 255))
    d = ImageDraw.Draw(img)
    random.seed(42)
    cell = 16
    n = size // cell

    def finder(x, y):
        d.rectangle([x, y, x + cell * 7, y + cell * 7], fill=(0, 0, 0))
        d.rectangle([x + cell, y + cell, x + cell * 6, y + cell * 6], fill=(255, 255, 255))
        d.rectangle([x + cell * 2, y + cell * 2, x + cell * 5, y + cell * 5], fill=(0, 0, 0))

    margin = cell
    for row in range(margin // cell, n - margin // cell):
        for col in range(margin // cell, n - margin // cell):
            if random.random() < 0.42:
                d.rectangle([col * cell, row * cell, (col + 1) * cell - 1, (row + 1) * cell - 1], fill=(20, 20, 24))
    d.rectangle([0, 0, size, size], fill=(255, 255, 255), outline=None)
    # 重绘数据区遮掉后加定位角
    finder(cell, cell)
    finder(size - cell * 8, cell)
    finder(cell, size - cell * 8)
    img.save(os.path.join(BASE, 'qrcode-wechat.jpg'), quality=90)


def make_og():
    w, h = 1200, 630
    img = Image.new('RGBA', (w, h), BG + (255,))
    img.alpha_composite(radial_glow((w, h), (w * 0.2, h * 0.3), 320, WARM, 120))
    img.alpha_composite(radial_glow((w, h), (w * 0.8, h * 0.7), 320, COOL, 120))
    img = img.filter(ImageFilter.GaussianBlur(2))
    d = ImageDraw.Draw(img)
    d.text((w / 2, h / 2 - 60), '中登产品经理GotoAGI', font=find_font(84), fill=TEXT, anchor='mm')
    d.text((w / 2, h / 2 + 40), '生活养生 × 科技 AI 教程', font=find_font(40), fill=(161, 161, 170), anchor='mm')
    d.text((w / 2, h - 60), 'xzzcy.com', font=find_font(28), fill=WARM, anchor='mm')
    img.convert('RGB').save(os.path.join(BASE, 'og-image.png'))


if __name__ == '__main__':
    make_logo()
    make_qrcode()
    make_og()
    print('done:', os.listdir(BASE))
