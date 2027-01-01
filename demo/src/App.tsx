import { useMemo, useState } from 'react';
import {
  extractThaiIDInfo,
  formatLaserID,
  formatThaiID,
  generateMockThaiID,
  getProvinceName,
  isFormattedThaiID,
  maskThaiID,
  parseThaiID,
  ThaiIDError,
  unformatLaserID,
  unformatThaiID,
  validateLaserID,
  validateThaiID,
} from '@krizad/thai-id-helper';
import { DemoLayout, useDemoLang, type DemoLang } from './components/DemoLayout';
import { CodeBlock } from './components/CodeBlock';
import {
  IconAlert,
  IconCheck,
  IconCode,
  IconCopy,
  IconLock,
  IconMapPin,
  IconScan,
  IconShield,
  IconShuffle,
  IconSparkles,
  IconTerminal,
  IconTrash,
} from './components/Icons';

const PROVINCE_PRESETS = ['10', '14', '15', '33', '50', '73', '83', '90'];

const COPY: Record<
  DemoLang,
  {
    title: string;
    subtitle: string;
    useCases: { title: string; description: string }[];
    personTypes: { value: number; label: string }[];
    playgroundTitle: string;
    playgroundDesc: string;
    inputLabel: string;
    inputPlaceholder: string;
    personTypeLabel: string;
    btnGenerate: string;
    btnTestInvalid: string;
    btnAutoFormat: string;
    btnClear: string;
    validBadge: string;
    invalidBadge: string;
    formattedTrue: string;
    formattedFalse: string;
    labelFormat: string;
    labelMask: string;
    labelUnformat: string;
    labelParse: string;
    waiting: string;
    copy: string;
    copied: string;
    extractTitle: string;
    extractNote: (valid: boolean) => string;
    extractPersonType: string;
    extractProvince: string;
    extractProvinceMissing: string;
    extractDistrict: string;
    extractBook: string;
    extractSequence: string;
    extractCheck: string;
    provinceLookupLabel: string;
    provinceLookupPlaceholder: string;
    provinceNameLabel: string;
    provinceNameEmpty: string;
    tryCode: string;
    laserTitle: string;
    laserDesc: string;
    laserLabel: string;
    laserPlaceholder: string;
    laserValidBadge: string;
    laserInvalidBadge: string;
    laserPresetValid: string;
    laserPresetLower: string;
    laserPresetInvalid: string;
    labelFormatLaser: string;
    labelUnformatLaser: string;
    examplesTitle: string;
    examplesDesc: string;
    examples: { id: string; title: string; desc: string; code: string }[];
  }
> = {
  th: {
    title: 'Thai ID Helper',
    subtitle:
      'ตรวจสอบเลขบัตรประชาชนไทย 13 หลักตามสูตร Modulus 11 จัดรูปแบบ เซ็นเซอร์ตามหลัก PDPA สุ่มเลขสำหรับทดสอบ และแกะข้อมูลจังหวัดกับประเภทบุคคลได้ทันทีในแพ็กเกจเดียว',
    useCases: [
      {
        title: 'ฟอร์มสมัครสมาชิก / KYC',
        description: 'ตรวจสอบความถูกต้องของเลขบัตรทันทีฝั่ง client และ server ด้วยสูตร Modulus 11',
      },
      {
        title: 'ปกป้องข้อมูลตาม PDPA',
        description: 'เซ็นเซอร์เลขหลักกลางเป็น 1-1001-XXXXX-XX-6 ก่อนแสดงผลบนหน้าจอหรือบันทึก log',
      },
      {
        title: 'ทดสอบระบบด้วยข้อมูลจำลอง',
        description: 'สุ่มเลขบัตรที่ผ่านสูตรตรวจสอบพร้อมเลือกประเภทบุคคล 1–8 ได้สำหรับ QA และ Automated Test',
      },
    ],
    personTypes: [
      { value: 0, label: 'สุ่มทุกประเภท (1–8)' },
      { value: 1, label: 'ประเภท 1 — คนไทยแจ้งเกิดตามกำหนด' },
      { value: 2, label: 'ประเภท 2 — คนไทยแจ้งเกิดเกินกำหนด' },
      { value: 3, label: 'ประเภท 3 — อยู่ในทะเบียนบ้านเริ่มแรก' },
      { value: 4, label: 'ประเภท 4 — ย้ายเข้าช่วงเริ่มแรก' },
      { value: 5, label: 'ประเภท 5 — ตกสำรวจ / สองสัญชาติ' },
      { value: 6, label: 'ประเภท 6 — เข้าเมืองชั่วคราว' },
      { value: 7, label: 'ประเภท 7 — บุตรของประเภท 6' },
      { value: 8, label: 'ประเภท 8 — แปลงสัญชาติ / ต่างด้าวถาวร' },
    ],
    playgroundTitle: 'ทดลองใช้งานจริง',
    playgroundDesc:
      'กรอกเลขบัตร 13 หลัก (มีขีดหรือไม่มีขีด หรือเว้นวรรคก็ได้) หรือกดสุ่มเลขตัวอย่างเพื่อดูผลลัพธ์จากทุกฟังก์ชันแบบเรียลไทม์',
    inputLabel: 'เลขบัตรประชาชน 13 หลัก',
    inputPlaceholder: 'เช่น 1100100123456 หรือ 1-1001-00123-45-6',
    personTypeLabel: 'ประเภทบุคคลสำหรับสุ่มเลขบัตร (generateMockThaiID)',
    btnGenerate: 'สุ่มเลขบัตรที่ถูกต้อง',
    btnTestInvalid: 'ทดสอบเลขผิด',
    btnAutoFormat: 'ใส่ขีดอัตโนมัติ',
    btnClear: 'ล้างค่า',
    validBadge: '✓ validateThaiID: ถูกต้อง',
    invalidBadge: '✗ validateThaiID: ไม่ถูกต้อง',
    formattedTrue: 'isFormattedThaiID: true (มีขีด)',
    formattedFalse: 'isFormattedThaiID: false',
    labelFormat: 'formatThaiID() — รูปแบบมาตรฐาน',
    labelMask: 'maskThaiID() — เซ็นเซอร์ตาม PDPA',
    labelUnformat: 'unformatThaiID() — ลบขีดและช่องว่าง',
    labelParse: 'parseThaiID() — คืนค่า ThaiID หรือโยน ThaiIDError',
    waiting: 'รอข้อมูล...',
    copy: 'คัดลอก',
    copied: 'คัดลอกแล้ว',
    extractTitle: 'ข้อมูลที่แกะได้จาก extractThaiIDInfo()',
    extractNote: (valid) =>
      `หมายเหตุ: แสดงข้อมูลโครงสร้างตามหลักเลข 13 หลัก (สถานะสูตรคณิตศาสตร์: ${valid ? 'ถูกต้อง' : 'ไม่ถูกต้อง'})`,
    extractPersonType: 'ประเภทบุคคล (หลักที่ 1)',
    extractProvince: 'จังหวัด (หลักที่ 2–3)',
    extractProvinceMissing: '· ไม่พบรหัสจังหวัด',
    extractDistrict: 'รหัสอำเภอ/เขต (หลักที่ 4–5)',
    extractBook: 'เลขที่เล่มสูติบัตร (หลักที่ 6–10)',
    extractSequence: 'ลำดับที่ (หลักที่ 11–12)',
    extractCheck: 'หลักตรวจสอบ (หลักที่ 13)',
    provinceLookupLabel: 'ทดลองค้นหาจังหวัดจากรหัส 2 หลัก — getProvinceName(code)',
    provinceLookupPlaceholder: 'เช่น 10, 14, 50',
    provinceNameLabel: 'ชื่อจังหวัด (TH / EN)',
    provinceNameEmpty: 'ไม่พบรหัสจังหวัดนี้',
    tryCode: 'ลองกดรหัส:',
    laserTitle: 'ตรวจสอบและจัดรูปแบบเลขหลังบัตร (Laser ID)',
    laserDesc: 'รูปแบบมาตรฐาน XX0-XXXXXXX-XX (ตัวอักษรภาษาอังกฤษ 2 ตัว + ตัวเลข 10 หลัก)',
    laserLabel: 'เลขหลังบัตรประชาชน (Laser ID)',
    laserPlaceholder: 'เช่น ME0-1234567-89 หรือ me0123456789',
    laserValidBadge: '✓ validateLaserID: รูปแบบถูกต้อง',
    laserInvalidBadge: '✗ validateLaserID: รูปแบบไม่ถูกต้อง',
    laserPresetValid: 'ME0-1234567-89',
    laserPresetLower: 'ab0123456789 (พิมพ์เล็ก)',
    laserPresetInvalid: 'M00-1234567-89 (ผิด)',
    labelFormatLaser: 'formatLaserID()',
    labelUnformatLaser: 'unformatLaserID()',
    examplesTitle: 'ตัวอย่างการใช้งานโค้ดครบทุกฟังก์ชัน',
    examplesDesc: 'คัดลอกไปใช้งานในโปรเจกต์ TypeScript หรือ JavaScript ได้ทันที',
    examples: [
      {
        id: 'validate',
        title: 'ตรวจสอบความถูกต้อง & Branded Type',
        desc: 'ตรวจสูตร Modulus 11 ด้วย validateThaiID หรือบังคับให้ผ่านการตรวจสอบด้วย parseThaiID ที่โยน ThaiIDError เมื่อเลขไม่ถูกต้อง',
        code: `import { validateThaiID, parseThaiID, ThaiIDError } from '@krizad/thai-id-helper';

const ok = validateThaiID('1-1001-00123-45-6'); // true หรือ false (รองรับขีดและช่องว่าง)

try {
  const safeId = parseThaiID('1100100123456'); // ได้ type ThaiID (string ไม่มีขีด)
  console.log('เลขถูกต้อง:', safeId);
} catch (error) {
  if (error instanceof ThaiIDError) {
    console.error('เลขบัตรไม่ถูกต้อง:', error.message);
  }
}`,
      },
      {
        id: 'format',
        title: 'จัดรูปแบบ ลบขีด และตรวจสอบรูปแบบ',
        desc: 'แปลงเลข 13 หลักเป็นรูปแบบ X-XXXX-XXXXX-XX-X สำหรับแสดงผล หรือล้างขีดออกก่อนบันทึกลงฐานข้อมูล',
        code: `import { formatThaiID, unformatThaiID, isFormattedThaiID } from '@krizad/thai-id-helper';

formatThaiID('1100100123456');         // '1-1001-00123-45-6'
unformatThaiID('1-1001-00123-45-6');   // '1100100123456'
isFormattedThaiID('1-1001-00123-45-6'); // true
isFormattedThaiID('1100100123456');     // false`,
      },
      {
        id: 'mask',
        title: 'เซ็นเซอร์ข้อมูลส่วนบุคคล (PDPA)',
        desc: 'ปิดบังเลขหลักกลางเพื่อนำไปแสดงบนหน้าจอ ใบเสร็จ หรือ log โดยลดความเสี่ยงข้อมูลรั่วไหลตามหลัก PDPA',
        code: `import { maskThaiID } from '@krizad/thai-id-helper';

maskThaiID('1100100123456');     // '1-1001-XXXXX-XX-6'
maskThaiID('1-1001-00123-45-6'); // '1-1001-XXXXX-XX-6'`,
      },
      {
        id: 'extract',
        title: 'แกะข้อมูลเชิงลึกและค้นหาชื่อจังหวัด',
        desc: 'อ่านประเภทบุคคล รหัสจังหวัด ชื่อจังหวัดภาษาไทย (ครบ 77 จังหวัดตามรหัสกรมการปกครอง) รหัสอำเภอ/เขต และหลักตรวจสอบ',
        code: `import { extractThaiIDInfo, getProvinceName } from '@krizad/thai-id-helper';

const info = extractThaiIDInfo('1100100123456');
console.log(info.isValid);                // true/false
console.log(info.personType);             // คำอธิบายประเภทบุคคล
console.log(info.provinceCode);           // '10'
console.log(info.provinceName);           // 'กรุงเทพมหานคร'
console.log(info.provinceNameEn);         // 'Bangkok'
console.log(info.districtCode);           // '01'
console.log(info.birthCertificateBookNo); // '00123'
console.log(info.sequenceNo);             // '45'
console.log(info.checkDigit);             // '6'

getProvinceName('14');       // 'พระนครศรีอยุธยา'
getProvinceName('14', 'en'); // 'Phra Nakhon Si Ayutthaya'
getProvinceName('33');       // 'ศรีสะเกษ'`,
      },
      {
        id: 'laser',
        title: 'ตรวจสอบและจัดรูปแบบเลขหลังบัตร (Laser ID)',
        desc: 'ตรวจรูปแบบเลขหลังบัตร XX0-XXXXXXX-XX (รองรับขีด ช่องว่าง และตัวพิมพ์เล็ก) พร้อมจัดรูปแบบให้เป็นตัวพิมพ์ใหญ่มาตรฐาน',
        code: `import { validateLaserID, formatLaserID, unformatLaserID } from '@krizad/thai-id-helper';

validateLaserID('ME0-1234567-89'); // true
validateLaserID('me0 1234567 89'); // true
formatLaserID('me0123456789');     // 'ME0-1234567-89'
unformatLaserID('me0-1234567-89'); // 'ME0123456789'`,
      },
      {
        id: 'mock',
        title: 'สุ่มเลขบัตรสำหรับทดสอบ (Mock Generator)',
        desc: 'สร้างเลขบัตรประชาชนที่ถูกต้องตามสูตรคณิตศาสตร์สำหรับ Unit Test, E2E Test หรือหน้า Demo โดยระบุประเภทบุคคล 1–8 ได้',
        code: `import { generateMockThaiID } from '@krizad/thai-id-helper';

const randomId = generateMockThaiID();       // สุ่มหลักแรก 1–8
const thaiCitizenId = generateMockThaiID(1); // ขึ้นต้นด้วย 1`,
      },
    ],
  },
  en: {
    title: 'Thai ID Helper',
    subtitle:
      'Validate 13-digit Thai National IDs using the official Modulus 11 formula, format and mask numbers for PDPA compliance, generate valid mock IDs, and extract province and person-type metadata.',
    useCases: [
      {
        title: 'Signup & KYC Forms',
        description: 'Validate Thai National IDs on both client and server with the official Modulus 11 check digit.',
      },
      {
        title: 'PDPA Privacy Masking',
        description: 'Mask middle digits as 1-1001-XXXXX-XX-6 before displaying on screen or writing to logs.',
      },
      {
        title: 'QA & Automated Testing',
        description: 'Generate mathematically valid mock IDs with selectable person types (1–8) for tests and demos.',
      },
    ],
    personTypes: [
      { value: 0, label: 'Random type (1–8)' },
      { value: 1, label: 'Type 1 — Thai citizen, registered on time' },
      { value: 2, label: 'Type 2 — Thai citizen, late registration' },
      { value: 3, label: 'Type 3 — Initial house registration' },
      { value: 4, label: 'Type 4 — Moved in before ID rollout' },
      { value: 5, label: 'Type 5 — Added late / dual nationality' },
      { value: 6, label: 'Type 6 — Temporary resident' },
      { value: 7, label: 'Type 7 — Child of type 6' },
      { value: 8, label: 'Type 8 — Naturalized / permanent resident' },
    ],
    playgroundTitle: 'Interactive Playground',
    playgroundDesc:
      'Enter a 13-digit Thai ID (with or without dashes or spaces) or generate a mock ID to inspect every function in real time.',
    inputLabel: '13-digit Thai National ID',
    inputPlaceholder: 'e.g. 1100100123456 or 1-1001-00123-45-6',
    personTypeLabel: 'Person type for mock generator (generateMockThaiID)',
    btnGenerate: 'Generate Valid ID',
    btnTestInvalid: 'Test Invalid ID',
    btnAutoFormat: 'Auto-format',
    btnClear: 'Clear',
    validBadge: '✓ validateThaiID: valid',
    invalidBadge: '✗ validateThaiID: invalid',
    formattedTrue: 'isFormattedThaiID: true (dashed)',
    formattedFalse: 'isFormattedThaiID: false',
    labelFormat: 'formatThaiID() — Standard Format',
    labelMask: 'maskThaiID() — PDPA Masking',
    labelUnformat: 'unformatThaiID() — Strip Dashes & Spaces',
    labelParse: 'parseThaiID() — Returns ThaiID or Throws ThaiIDError',
    waiting: 'Waiting for input...',
    copy: 'Copy',
    copied: 'Copied',
    extractTitle: 'Extracted Data from extractThaiIDInfo()',
    extractNote: (valid) =>
      `Note: Displays the structural segments of the 13 digits (check-digit valid: ${valid ? 'true' : 'false'}).`,
    extractPersonType: 'Person Type (Digit 1)',
    extractProvince: 'Province (Digits 2–3)',
    extractProvinceMissing: '· Unknown province code',
    extractDistrict: 'District Code (Digits 4–5)',
    extractBook: 'Birth Certificate Book (Digits 6–10)',
    extractSequence: 'Sequence No. (Digits 11–12)',
    extractCheck: 'Check Digit (Digit 13)',
    provinceLookupLabel: 'Look up province by 2-digit code — getProvinceName(code)',
    provinceLookupPlaceholder: 'e.g. 10, 14, 50',
    provinceNameLabel: 'Province Name (TH / EN)',
    provinceNameEmpty: 'Province code not found',
    tryCode: 'Try code:',
    laserTitle: 'Laser ID Validation & Formatting (Back of Card)',
    laserDesc: 'Standard format XX0-XXXXXXX-XX (2 uppercase ASCII letters followed by 10 digits).',
    laserLabel: 'Laser ID',
    laserPlaceholder: 'e.g. ME0-1234567-89 or me0123456789',
    laserValidBadge: '✓ validateLaserID: valid',
    laserInvalidBadge: '✗ validateLaserID: invalid',
    laserPresetValid: 'ME0-1234567-89',
    laserPresetLower: 'ab0123456789 (lowercase)',
    laserPresetInvalid: 'M00-1234567-89 (invalid)',
    labelFormatLaser: 'formatLaserID()',
    labelUnformatLaser: 'unformatLaserID()',
    examplesTitle: 'Complete Code Examples',
    examplesDesc: 'Copy and paste directly into your TypeScript or JavaScript project.',
    examples: [
      {
        id: 'validate',
        title: 'Validation & Branded Type',
        desc: 'Check Modulus 11 with validateThaiID, or enforce validity at runtime with parseThaiID which throws ThaiIDError on invalid inputs.',
        code: `import { validateThaiID, parseThaiID, ThaiIDError } from '@krizad/thai-id-helper';

const ok = validateThaiID('1-1001-00123-45-6'); // true or false (ignores dashes & spaces)

try {
  const safeId = parseThaiID('1100100123456'); // returns branded ThaiID type
  console.log('Valid ID:', safeId);
} catch (error) {
  if (error instanceof ThaiIDError) {
    console.error('Invalid Thai ID:', error.message);
  }
}`,
      },
      {
        id: 'format',
        title: 'Format, Unformat & Check Pattern',
        desc: 'Convert 13 digits into the readable X-XXXX-XXXXX-XX-X format for display, or strip formatting before storing in a database.',
        code: `import { formatThaiID, unformatThaiID, isFormattedThaiID } from '@krizad/thai-id-helper';

formatThaiID('1100100123456');         // '1-1001-00123-45-6'
unformatThaiID('1-1001-00123-45-6');   // '1100100123456'
isFormattedThaiID('1-1001-00123-45-6'); // true
isFormattedThaiID('1100100123456');     // false`,
      },
      {
        id: 'mask',
        title: 'PDPA Privacy Masking',
        desc: 'Mask the middle 7 digits for UI display, receipts, or logs to help comply with Thailand PDPA guidelines.',
        code: `import { maskThaiID } from '@krizad/thai-id-helper';

maskThaiID('1100100123456');     // '1-1001-XXXXX-XX-6'
maskThaiID('1-1001-00123-45-6'); // '1-1001-XXXXX-XX-6'`,
      },
      {
        id: 'extract',
        title: 'Extract Metadata & Province Lookup',
        desc: 'Read person type, DOPA province code, Thai province name (all 77 provinces), district code, and check digit.',
        code: `import { extractThaiIDInfo, getProvinceName } from '@krizad/thai-id-helper';

const info = extractThaiIDInfo('1100100123456');
console.log(info.isValid);                // true/false
console.log(info.personType);             // Thai description of person type
console.log(info.provinceCode);           // '10'
console.log(info.provinceName);           // 'กรุงเทพมหานคร'
console.log(info.provinceNameEn);         // 'Bangkok'
console.log(info.districtCode);           // '01'
console.log(info.birthCertificateBookNo); // '00123'
console.log(info.sequenceNo);             // '45'
console.log(info.checkDigit);             // '6'

getProvinceName('14');       // 'พระนครศรีอยุธยา'
getProvinceName('14', 'en'); // 'Phra Nakhon Si Ayutthaya'
getProvinceName('33');       // 'ศรีสะเกษ'`,
      },
      {
        id: 'laser',
        title: 'Laser ID Validation & Formatting',
        desc: 'Validate and normalize the 12-character code on the back of Thai ID cards (XX0-XXXXXXX-XX), ignoring hyphens, spaces, and case.',
        code: `import { validateLaserID, formatLaserID, unformatLaserID } from '@krizad/thai-id-helper';

validateLaserID('ME0-1234567-89'); // true
validateLaserID('me0 1234567 89'); // true
formatLaserID('me0123456789');     // 'ME0-1234567-89'
unformatLaserID('me0-1234567-89'); // 'ME0123456789'`,
      },
      {
        id: 'mock',
        title: 'Generate Valid Mock IDs',
        desc: 'Create mathematically valid Thai IDs for unit tests, E2E tests, or demos with an optional person type (1–8).',
        code: `import { generateMockThaiID } from '@krizad/thai-id-helper';

const randomId = generateMockThaiID();       // random first digit 1–8
const thaiCitizenId = generateMockThaiID(1); // starts with 1`,
      },
    ],
  },
};

function App() {
  const [lang, setLang] = useDemoLang();
  const c = COPY[lang];

  const [inputValue, setInputValue] = useState(() => generateMockThaiID(1));
  const [selectedType, setSelectedType] = useState(0);
  const [provinceCodeInput, setProvinceCodeInput] = useState('10');
  const [laserInput, setLaserInput] = useState('ME0-1234567-89');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (text: string, key: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  const result = useMemo(() => {
    const trimmed = inputValue.trim();
    const unformatted = unformatThaiID(inputValue);
    const hasValue = trimmed.length > 0;
    const isValid = hasValue ? validateThaiID(inputValue) : null;
    const isFormatted = hasValue ? isFormattedThaiID(trimmed) : null;
    const formatted = hasValue ? formatThaiID(inputValue) : '';
    const masked = hasValue ? maskThaiID(inputValue) : '';
    const info = hasValue ? extractThaiIDInfo(inputValue) : null;

    let parseStatus: { ok: true; value: string } | { ok: false; message: string } | null = null;
    if (hasValue) {
      try {
        parseStatus = { ok: true, value: parseThaiID(inputValue) };
      } catch (err) {
        parseStatus = {
          ok: false,
          message: err instanceof ThaiIDError ? `ThaiIDError: ${err.message}` : String(err),
        };
      }
    }

    return { hasValue, unformatted, isValid, isFormatted, formatted, masked, info, parseStatus };
  }, [inputValue]);

  const provinceLookupName = useMemo(() => getProvinceName(provinceCodeInput.trim()), [provinceCodeInput]);
  const provinceLookupNameEn = useMemo(() => getProvinceName(provinceCodeInput.trim(), 'en'), [provinceCodeInput]);
  const laserResult = useMemo(() => {
    const hasValue = laserInput.trim().length > 0;
    return {
      hasValue,
      isValid: hasValue ? validateLaserID(laserInput) : null,
      formatted: hasValue ? formatLaserID(laserInput) : '',
      unformatted: hasValue ? unformatLaserID(laserInput) : '',
    };
  }, [laserInput]);

  const handleGenerateMock = () => {
    setInputValue(generateMockThaiID(selectedType === 0 ? undefined : selectedType));
  };

  const handleTestInvalid = () => {
    const valid = generateMockThaiID(1);
    const wrongLast = (Number(valid[12]) + 1) % 10;
    setInputValue(`${valid.slice(0, 12)}${wrongLast}`);
  };

  const useCasesWithIcons = c.useCases.map((item, idx) => ({
    ...item,
    icon: [
      <IconShield key="shield" size={18} />,
      <IconLock key="lock" size={18} />,
      <IconShuffle key="shuffle" size={18} />,
    ][idx],
  }));

  return (
    <DemoLayout
      activePackage="thai-id"
      packageName="@krizad/thai-id-helper"
      title={c.title}
      subtitle={c.subtitle}
      githubUrl="https://github.com/krizad/thai-id-helper-package"
      useCases={useCasesWithIcons}
      lang={lang}
      onLangChange={setLang}
    >
      <section className="section" id="playground">
        <div className="section-header">
          <h2 className="section-title section-title-row">
            <span className="section-title-icon">
              <IconTerminal size={17} />
            </span>
            {c.playgroundTitle}
          </h2>
          <p className="section-desc">{c.playgroundDesc}</p>
        </div>

        <div className="card">
          <div className="form-grid-2">
            <div className="field-group">
              <label htmlFor="id-input" className="field-label">
                {c.inputLabel}
              </label>
              <input
                id="id-input"
                type="text"
                className="input mono"
                placeholder={c.inputPlaceholder}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                maxLength={25}
              />
            </div>

            <div className="field-group">
              <label htmlFor="person-type-select" className="field-label">
                {c.personTypeLabel}
              </label>
              <select
                id="person-type-select"
                className="select"
                value={selectedType}
                onChange={(e) => setSelectedType(Number(e.target.value))}
              >
                {c.personTypes.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="input-row mt-2">
            <button type="button" className="btn btn-primary" onClick={handleGenerateMock}>
              <IconShuffle size={15} />
              {c.btnGenerate}
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleTestInvalid}>
              <IconAlert size={15} />
              {c.btnTestInvalid}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setInputValue(formatThaiID(inputValue))}
              disabled={!result.hasValue}
            >
              <IconSparkles size={15} />
              {c.btnAutoFormat}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setInputValue('')}>
              <IconTrash size={14} />
              {c.btnClear}
            </button>
          </div>

          {result.hasValue && (
            <div className="badge-row mt-2">
              <span className={`badge ${result.isValid ? 'badge-success' : 'badge-danger'}`}>
                {result.isValid ? c.validBadge : c.invalidBadge}
              </span>
              <span className={`badge ${result.isFormatted ? 'badge-info' : 'badge-neutral'}`}>
                {result.isFormatted ? c.formattedTrue : c.formattedFalse}
              </span>
            </div>
          )}

          <div className="output-grid mt-3">
            <div className="output-box">
              <div className="output-header">
                <span className="output-label">{c.labelFormat}</span>
                {result.formatted && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => handleCopy(result.formatted, 'formatted')}>
                    {copiedKey === 'formatted' ? <IconCheck size={13} /> : <IconCopy size={13} />}
                    {copiedKey === 'formatted' ? c.copied : c.copy}
                  </button>
                )}
              </div>
              <div className={`output-value ${!result.formatted ? 'muted' : ''}`}>{result.formatted || c.waiting}</div>
            </div>

            <div className="output-box">
              <div className="output-header">
                <span className="output-label">{c.labelMask}</span>
                {result.masked && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => handleCopy(result.masked, 'masked')}>
                    {copiedKey === 'masked' ? <IconCheck size={13} /> : <IconCopy size={13} />}
                    {copiedKey === 'masked' ? c.copied : c.copy}
                  </button>
                )}
              </div>
              <div className={`output-value ${!result.masked ? 'muted' : ''}`}>{result.masked || c.waiting}</div>
            </div>

            <div className="output-box">
              <div className="output-header">
                <span className="output-label">{c.labelUnformat}</span>
                {result.unformatted && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => handleCopy(result.unformatted, 'unformatted')}>
                    {copiedKey === 'unformatted' ? <IconCheck size={13} /> : <IconCopy size={13} />}
                    {copiedKey === 'unformatted' ? c.copied : c.copy}
                  </button>
                )}
              </div>
              <div className={`output-value ${!result.unformatted ? 'muted' : ''}`}>{result.unformatted || c.waiting}</div>
            </div>

            <div className="output-box">
              <div className="output-header">
                <span className="output-label">{c.labelParse}</span>
              </div>
              {!result.parseStatus ? (
                <div className="output-value muted">{c.waiting}</div>
              ) : result.parseStatus.ok ? (
                <div className="output-value success">{result.parseStatus.value} (ThaiID)</div>
              ) : (
                <div className="output-value error">{result.parseStatus.message}</div>
              )}
            </div>
          </div>

          {result.info && result.info.provinceCode && (
            <>
              <hr className="divider" />
              <h3 className="example-title mb-1">{c.extractTitle}</h3>
              <p className="example-desc">{c.extractNote(result.info.isValid)}</p>
              <div className="output-grid-3">
                <div className="output-box" style={{ gridColumn: '1 / -1' }}>
                  <div className="output-label">{c.extractPersonType}</div>
                  <div className="output-value plain">{result.info.personType}</div>
                </div>
                <div className="output-box">
                  <div className="output-label">{c.extractProvince}</div>
                  <div className="output-value plain">
                    <span className="mono">{result.info.provinceCode}</span>{' '}
                    {result.info.provinceName
                      ? `· ${lang === 'en' ? `${result.info.provinceNameEn} (${result.info.provinceName})` : `${result.info.provinceName} (${result.info.provinceNameEn})`}`
                      : c.extractProvinceMissing}
                  </div>
                </div>
                <div className="output-box">
                  <div className="output-label">{c.extractDistrict}</div>
                  <div className="output-value">{result.info.districtCode}</div>
                </div>
                <div className="output-box">
                  <div className="output-label">{c.extractBook}</div>
                  <div className="output-value">{result.info.birthCertificateBookNo}</div>
                </div>
                <div className="output-box">
                  <div className="output-label">{c.extractSequence}</div>
                  <div className="output-value">{result.info.sequenceNo}</div>
                </div>
                <div className="output-box">
                  <div className="output-label">{c.extractCheck}</div>
                  <div className="output-value">{result.info.checkDigit}</div>
                </div>
              </div>
            </>
          )}

          <hr className="divider" />
          <h3 className="example-title mb-1 inline-heading">
            <IconMapPin size={16} />
            {c.provinceLookupLabel}
          </h3>
          <div className="form-grid-2 mt-1" style={{ alignItems: 'end' }}>
            <div className="field-group">
              <label htmlFor="province-code-input" className="field-label">
                {c.provinceLookupPlaceholder}
              </label>
              <input
                id="province-code-input"
                type="text"
                className="input mono"
                value={provinceCodeInput}
                onChange={(e) => setProvinceCodeInput(e.target.value)}
                maxLength={2}
                placeholder={c.provinceLookupPlaceholder}
              />
            </div>
            <div className="output-box">
              <div className="output-label">{c.provinceNameLabel}</div>
              <div className={`output-value plain ${!provinceLookupName ? 'muted' : ''}`}>
                {provinceLookupName
                  ? lang === 'en'
                    ? `${provinceLookupNameEn} (${provinceLookupName})`
                    : `${provinceLookupName} (${provinceLookupNameEn})`
                  : c.provinceNameEmpty}
              </div>
            </div>
          </div>
          <div className="chips">
            <span className="chips-label">{c.tryCode}</span>
            {PROVINCE_PRESETS.map((code) => (
              <button key={code} type="button" className="chip mono" onClick={() => setProvinceCodeInput(code)}>
                {code}
              </button>
            ))}
          </div>

          <hr className="divider" />
          <h3 className="example-title mb-1 inline-heading">
            <IconScan size={17} />
            {c.laserTitle}
          </h3>
          <p className="example-desc">{c.laserDesc}</p>
          <div className="field-group">
            <label htmlFor="laser-input" className="field-label">
              {c.laserLabel}
            </label>
            <input
              id="laser-input"
              type="text"
              className="input mono"
              value={laserInput}
              onChange={(e) => setLaserInput(e.target.value)}
              placeholder={c.laserPlaceholder}
              maxLength={20}
            />
          </div>
          <div className="chips">
            <span className="chips-label">{c.tryCode}</span>
            <button type="button" className="chip mono" onClick={() => setLaserInput('ME0-1234567-89')}>
              {c.laserPresetValid}
            </button>
            <button type="button" className="chip mono" onClick={() => setLaserInput('ab0123456789')}>
              {c.laserPresetLower}
            </button>
            <button type="button" className="chip mono" onClick={() => setLaserInput('M00-1234567-89')}>
              {c.laserPresetInvalid}
            </button>
          </div>
          {laserResult.hasValue && (
            <div className="badge-row mt-2">
              <span className={`badge ${laserResult.isValid ? 'badge-success' : 'badge-danger'}`}>
                {laserResult.isValid ? c.laserValidBadge : c.laserInvalidBadge}
              </span>
            </div>
          )}
          <div className="output-grid mt-2">
            <div className="output-box">
              <div className="output-label">{c.labelFormatLaser}</div>
              <div className={`output-value ${!laserResult.formatted ? 'muted' : ''}`}>
                {laserResult.formatted || c.waiting}
              </div>
            </div>
            <div className="output-box">
              <div className="output-label">{c.labelUnformatLaser}</div>
              <div className={`output-value ${!laserResult.unformatted ? 'muted' : ''}`}>
                {laserResult.unformatted || c.waiting}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="examples">
        <div className="section-header">
          <h2 className="section-title section-title-row">
            <span className="section-title-icon">
              <IconCode size={17} />
            </span>
            {c.examplesTitle}
          </h2>
          <p className="section-desc">{c.examplesDesc}</p>
        </div>

        <div className="examples-grid">
          {c.examples.map((ex) => (
            <div key={ex.id} className="example-card">
              <h3 className="example-title">{ex.title}</h3>
              <p className="example-desc">{ex.desc}</p>
              <CodeBlock title="example.ts" code={ex.code} lang={lang} />
            </div>
          ))}
        </div>
      </section>
    </DemoLayout>
  );
}

export default App;
