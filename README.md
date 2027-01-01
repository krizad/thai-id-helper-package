# @krizad/thai-id-helper

[![npm version](https://img.shields.io/npm/v/@krizad/thai-id-helper.svg)](https://www.npmjs.com/package/@krizad/thai-id-helper)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node >=18](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](package.json)
[![Live Demo](https://img.shields.io/badge/demo-interactive-2563eb.svg)](https://krizad.github.io/thai-id-helper-package/)

Zero-dependency TypeScript toolkit for validating, formatting, masking (PDPA), generating mock Thai National IDs, extracting 77-province metadata (TH/EN), and validating back-of-card Laser IDs.

ชุดเครื่องมือ TypeScript แบบ zero-dependency สำหรับตรวจสอบเลขบัตรประชาชนไทย 13 หลัก จัดรูปแบบ เซ็นเซอร์ตามหลัก PDPA สุ่มเลขสำหรับทดสอบ แกะข้อมูลจังหวัด (ไทย/อังกฤษ ครบ 77 จังหวัด) และตรวจสอบเลขหลังบัตร (Laser ID)

---

## Features / ความสามารถหลัก

- **Validate & Parse** — Official Modulus 11 check-digit validation (`validateThaiID`) and branded `ThaiID` parser (`parseThaiID` / `ThaiIDError`)
- **Format & Unformat** — Standard `X-XXXX-XXXXX-XX-X` pattern (`formatThaiID`, `unformatThaiID`, `isFormattedThaiID`), ignores hyphens and whitespace
- **PDPA Masking** — Privacy-safe masking (`1-1001-XXXXX-XX-6`) via `maskThaiID`
- **Metadata Extraction & Explanation** — Decode person type (0–8, TH/EN), region (1–9, TH/EN), all 77 provinces (TH/EN), all 927 DOPA districts (TH/EN), municipal office range (51–99), expected check digit, and position-by-position explanations (`extractThaiIDInfo`, `explainThaiID`, `getProvinceName`, `getDistrictName`, `getRegionName`, `getPersonTypeDescription`)
- **Laser ID Support** — Validate, format (`XX0-XXXXXXX-XX`), and normalize back-of-card Laser IDs (`validateLaserID`, `formatLaserID`, `unformatLaserID`)
- **Mock Generator** — Generate mathematically valid IDs for tests/demos with optional person type 1–8 (`generateMockThaiID`)
- **Dual ESM / CJS + Full TypeScript Types** — Zero runtime dependencies, tree-shakeable (`sideEffects: false`)

## Installation / การติดตั้ง

```bash
# npm
npm install @krizad/thai-id-helper

# pnpm
pnpm add @krizad/thai-id-helper

# yarn
yarn add @krizad/thai-id-helper
```

## Usage Examples / ตัวอย่างการใช้งาน

### 1. Validate & Strict Parse (`validateThaiID`, `parseThaiID`)

```typescript
import { validateThaiID, parseThaiID, ThaiIDError } from '@krizad/thai-id-helper';

validateThaiID('1-1001-00123-45-6'); // true or false (ignores hyphens & spaces)

try {
  const safeId = parseThaiID('1100100123456'); // branded ThaiID type
  console.log('Valid ID:', safeId);
} catch (error) {
  if (error instanceof ThaiIDError) {
    console.error('Invalid Thai ID:', error.message);
  }
}
```

### 2. Format, Unformat & Mask for PDPA (`formatThaiID`, `unformatThaiID`, `isFormattedThaiID`, `maskThaiID`)

```typescript
import { formatThaiID, unformatThaiID, isFormattedThaiID, maskThaiID } from '@krizad/thai-id-helper';

formatThaiID('1100100123456');          // '1-1001-00123-45-6'
unformatThaiID('1-1001-00123-45-6');    // '1100100123456'
isFormattedThaiID('1-1001-00123-45-6'); // true
maskThaiID('1100100123456');            // '1-1001-XXXXX-XX-6'
```

### 3. Extract Metadata & Province Lookup (`extractThaiIDInfo`, `getProvinceName`)

```typescript
import { extractThaiIDInfo, getProvinceName } from '@krizad/thai-id-helper';

const info = extractThaiIDInfo('1100100123456');
/*
{
  isValid: true | false,
  personType: 'คนที่เกิดและมีสัญชาติเป็นคนไทย และแจ้งเกิดภายในกำหนดเวลา',
  provinceCode: '10',
  provinceName: 'กรุงเทพมหานคร',
  provinceNameEn: 'Bangkok',
  districtCode: '01',
  birthCertificateBookNo: '00123',
  sequenceNo: '45',
  checkDigit: '6'
}
*/

getProvinceName('14');       // 'พระนครศรีอยุธยา'
getProvinceName('14', 'en'); // 'Phra Nakhon Si Ayutthaya'
getProvinceName('33');       // 'ศรีสะเกษ'
```

### 4. Back-of-Card Laser ID (`validateLaserID`, `formatLaserID`, `unformatLaserID`)

```typescript
import { validateLaserID, formatLaserID, unformatLaserID } from '@krizad/thai-id-helper';

validateLaserID('ME0-1234567-89'); // true
validateLaserID('me0 1234567 89'); // true
formatLaserID('me0123456789');     // 'ME0-1234567-89'
unformatLaserID('me0-1234567-89'); // 'ME0123456789'
```

### 5. Mock ID Generator (`generateMockThaiID`)

```typescript
import { generateMockThaiID } from '@krizad/thai-id-helper';

const anyMockId = generateMockThaiID();      // random first digit 1–8
const citizenMockId = generateMockThaiID(1); // starts with 1
```

## API Reference

| Function / Export | Description (EN / TH) |
| --- | --- |
| `validateThaiID(id: string): boolean` | Validate 13-digit check digit (Modulus 11) / ตรวจสอบสูตรเลขบัตร 13 หลัก |
| `parseThaiID(id: string): ThaiID` | Return branded `ThaiID` or throw `ThaiIDError` / แปลงเป็น `ThaiID` หรือโยน error |
| `formatThaiID(id: string): string` | Format as `X-XXXX-XXXXX-XX-X` / จัดรูปแบบใส่ขีด |
| `unformatThaiID(id: string): string` | Strip hyphens and whitespace / ลบขีดและช่องว่าง |
| `isFormattedThaiID(id: string): boolean` | Check `X-XXXX-XXXXX-XX-X` pattern / ตรวจว่ามีขีดครบหรือไม่ |
| `maskThaiID(id: string): string` | Mask middle 7 digits for PDPA / เซ็นเซอร์ตามหลัก PDPA |
| `generateMockThaiID(firstDigit?: number): string` | Generate valid mock ID (type 1–8) / สุ่มเลขบัตรที่ผ่านสูตร |
| `extractThaiIDInfo(id: string): ThaiIDInfo` | Decode full info: person type, region, 77 provinces, 927 districts, officeType, expectedCheckDigit / แกะข้อมูลจริงครบทุกส่วน |
| `explainThaiID(id: string, lang?: 'th' \| 'en'): ThaiIDSegment[]` | Explain all 6 digit positions with meaning and decoded value / อธิบายความหมายทีละตำแหน่ง |
| `getProvinceName(code: string, lang?: 'th' \| 'en'): string` | Lookup province name from 2-digit DOPA code (77 provinces) / ค้นหาชื่อจังหวัด (ไทย/อังกฤษ) |
| `getDistrictName(code: string, lang?: 'th' \| 'en'): string` | Lookup district/khet name from 4-digit DOPA code (927 districts) / ค้นหาชื่ออำเภอ-เขต (ไทย/อังกฤษ) |
| `getRegionName(code: string, lang?: 'th' \| 'en'): string` | Lookup region name from digit 2 (`1`–`9`) / ค้นหาชื่อภาค (ไทย/อังกฤษ) |
| `getPersonTypeDescription(digit: string, lang?: 'th' \| 'en'): string` | Lookup person type description (`0`–`8`) / คำอธิบายประเภทบุคคล |
| `validateLaserID(laserId: string): boolean` | Validate Laser ID (`XX0-XXXXXXX-XX`) / ตรวจสอบเลขหลังบัตร |
| `formatLaserID(laserId: string): string` | Format Laser ID uppercase with hyphens / จัดรูปแบบเลขหลังบัตร |
| `unformatLaserID(laserId: string): string` | Strip hyphens/spaces and uppercase / ลบขีดและแปลงเป็นตัวพิมพ์ใหญ่ |
| `ThaiID` / `ThaiIDInfo` / `ThaiIDSegment` / `RegistrationOfficeType` / `ThaiIDError` | Exported TypeScript types and custom error class |

## 13-Digit ID & Laser ID Structure / โครงสร้างเลขบัตร

| Segment | Meaning (EN) | ความหมาย (TH) |
| --- | --- | --- |
| Digit `1` | Person type (1–8) | ประเภทบุคคล (1–8) |
| Digits `2–3` | DOPA province code (77 provinces) | รหัสจังหวัดตามกรมการปกครอง |
| Digits `4–5` | District / Amphoe / Khet code | รหัสอำเภอ / เขต |
| Digits `6–10` | Birth certificate book / group no. | เลขที่เล่มสูติบัตร / กลุ่มบุคคล |
| Digits `11–12` | Sequence number | ลำดับที่ในกลุ่ม |
| Digit `13` | Modulus 11 check digit | หลักตรวจสอบความถูกต้อง |
| Back (`XX0-XXXXXXX-XX`) | 2 ASCII letters + 10 digits (Laser ID) | เลขหลังบัตรประชาชน (Laser ID) |

## Releasing to npm (Trusted Publishing / OIDC)

Create a matching `vX.Y.Z` tag on `main`, then run **Actions → Publish Package → Run workflow** with `release_tag` set to `vX.Y.Z`. No `NPM_TOKEN` is required once [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) is configured:

- Provider: **GitHub Actions**
- Organization or user: `krizad`
- Repository: `thai-id-helper-package`
- Workflow filename: `publish.yml`
- Allowed actions: enable **`npm publish`**

## KriZad Thai Helpers Suite

| Package | Description | Demo |
| --- | --- | --- |
| [`@krizad/thai-id-helper`](https://www.npmjs.com/package/@krizad/thai-id-helper) | Thai National ID (77 provinces, 927 districts) & Laser ID toolkit | [Live Demo](https://krizad.github.io/thai-id-helper-package/) |
| [`@krizad/thai-address-helper`](https://www.npmjs.com/package/@krizad/thai-address-helper) | Prefix-aware Thai address search, cascading dropdowns & reverse lookup | [Live Demo](https://krizad.github.io/thai-address-helper-package/) |
| [`@krizad/thai-financial-holiday-helper`](https://www.npmjs.com/package/@krizad/thai-financial-holiday-helper) | BOT Thai financial holidays, business-day math & live feed loader | [Live Demo](https://krizad.github.io/thai-financial-holiday-helper-package/) |
| [`@krizad/thai-baht-text`](https://www.npmjs.com/package/@krizad/thai-baht-text) | Thai Baht text converter, number reading, Thai digits & currency formatting | [Live Demo](https://krizad.github.io/thai-baht-text-package/) |
| [`@krizad/thai-phone-helper`](https://www.npmjs.com/package/@krizad/thai-phone-helper) | Thai phone validator, `+66`/E.164 formatter, PDPA masker & NBTC area codes | [Live Demo](https://krizad.github.io/thai-phone-helper-package/) |
| [`@krizad/thai-date-helper`](https://www.npmjs.com/package/@krizad/thai-date-helper) | Buddhist Era (พ.ศ.) date formatter, parser, Thai digits & relative time | [Live Demo](https://krizad.github.io/thai-date-helper-package/) |

## License

[MIT](LICENSE)
