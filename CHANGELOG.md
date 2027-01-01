# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2027-01-01

### Added

- Added all **927 official DOPA 4-digit district codes** (`src/districts.ts`, TH & EN) and `getDistrictName(officeCode, lang?)`
- Added `REGION_MAP` (digits `1`–`9`, TH & EN) and `getRegionName(regionCode, lang?)`
- Added `PERSON_TYPE_MAP` (digits `0`–`8`, TH & EN) and `getPersonTypeDescription(digit, lang?)`
- Extended `ThaiIDInfo` with `personTypeCode`, `personTypeEn`, `regionCode`, `regionName`, `regionNameEn`, `registrationOfficeCode`, `districtName`, `districtNameEn`, `officeType` (`'district' | 'municipality' | 'unknown'`), and `expectedCheckDigit`
- Added `explainThaiID(id, lang?)` returning 6 `ThaiIDSegment` objects with position, value, label, general meaning, and decoded real value
- Updated `generateMockThaiID()` to pick real DOPA province/district codes so mock IDs decode to real places
- Upgraded demo site with color-coded 13-digit anatomy bar, full position-by-position explanation cards, and 4-digit district code lookup

## [1.1.0] - 2027-01-01

### Added

- Added English province names (`PROVINCE_MAP_EN`) for all 77 DOPA codes
- Added `provinceNameEn` field to `ThaiIDInfo` returned by `extractThaiIDInfo()`
- Added optional `lang?: 'th' | 'en'` parameter to `getProvinceName(provinceCode, lang)` (defaults to `'th'`)
- Added back-of-card Laser ID helpers: `validateLaserID()`, `formatLaserID()`, and `unformatLaserID()` (`XX0-XXXXXXX-XX`)
- Updated demo playground and standardized bilingual EN/TH `README.md`
- Added GitHub Actions OIDC publish workflow (`publish.yml`) and included `lint` in `prepublishOnly`

## [1.0.1] - 2027-01-01

### Fixed

- Fixed DOPA province codes in `PROVINCE_MAP` for codes `14`–`19` (`14` พระนครศรีอยุธยา, `15` อ่างทอง, `16` ลพบุรี, `17` สิงห์บุรี, `18` ชัยนาท, `19` สระบุรี) and corrected spelling of `33` (`ศรีสะเกษ`)
- `formatThaiID()` and `maskThaiID()` now validate numeric 13-digit input before formatting/masking instead of checking length only
- `generateMockThaiID()` now rejects non-integer values (`1.5`, `NaN`, `Infinity`) with `ThaiIDError`
- `cleanID()` now strips both hyphens and whitespace

### Changed

- Updated `engines.node` requirement to `>=18`
- Added `--clean` flag to `build` script and separated `types` per `import` / `require` entry in `exports`
- Redesigned demo site with unified KriZad Thai Helpers theme, Light/Dark mode, and bilingual TH/EN switcher

## [1.0.0] - 2026-06-18

### Added

- **`validateThaiID()`** — validate Thai National ID using check-digit algorithm
- **`formatThaiID()`** — format a 13-digit ID with dashes (`X-XXXX-XXXXX-XX-X`)
- **`maskThaiID()`** — mask middle 7 digits for PDPA compliance
- **`generateMockThaiID(firstDigit?)`** — generate mock IDs for testing; optional `firstDigit` (1–8) to control person type
- **`extractThaiIDInfo()`** — extract person type, province code, district code, etc. from an ID
- **`parseThaiID()`** — strict parser returning a branded `ThaiID` type or throwing `ThaiIDError`
- **`unformatThaiID()`** — remove dashes from a formatted Thai ID
- **`isFormattedThaiID()`** — check if a string matches the `X-XXXX-XXXXX-XX-X` format
- **`ThaiID` branded type** — compile-time guarantee that a string is a validated Thai ID
- **`ThaiIDError` class** — custom error thrown by `parseThaiID()` and `generateMockThaiID()`
- **`getProvinceName()`** — look up province name in Thai from a 2-digit province code
- **`provinceName` field** on `ThaiIDInfo` returned by `extractThaiIDInfo()`
- ESM/CJS dual-package support via `exports` map
- `sideEffects: false` for tree-shaking
- `files` field to control published files
- `publishConfig.access: "public"`
- `engines` field (`node >= 16`)
- Scripts — `build`, `dev`, `test`, `test:watch`, `test:coverage`, `lint`, `lint:fix`, `format`, `format:check`, `typecheck`
- ESLint flat config with TypeScript support
- Prettier config
- GitHub Actions CI — matrix testing on Node 18/20/22
- JSDoc `@param` and `@returns` tags on all exported functions

[1.0.0]: https://github.com/krizad/thai-id-helper-package/releases/tag/v1.0.0