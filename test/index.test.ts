import { describe, it, expect } from 'vitest';
import {
  validateThaiID,
  formatThaiID,
  unformatThaiID,
  isFormattedThaiID,
  maskThaiID,
  generateMockThaiID,
  parseThaiID,
  extractThaiIDInfo,
  explainThaiID,
  getProvinceName,
  getDistrictName,
  getRegionName,
  getPersonTypeDescription,
  validateLaserID,
  formatLaserID,
  unformatLaserID,
  ThaiIDError,
} from '../src/index';
import { DISTRICT_DATA } from '../src/districts';

describe('Thai ID Kit', () => {
  describe('validateThaiID', () => {
    it('should return true for a mathematically valid ID', () => {
      const validId = generateMockThaiID();
      expect(validateThaiID(validId)).toBe(true);
    });

    it('should return false for invalid length', () => {
      expect(validateThaiID('12345')).toBe(false);
      expect(validateThaiID('12345678901234')).toBe(false);
      expect(validateThaiID('')).toBe(false);
    });

    it('should return false for invalid check digit', () => {
      const validId = generateMockThaiID();
      const lastDigit = parseInt(validId.charAt(12));
      const invalidDigit = (lastDigit + 1) % 10;
      const invalidId = validId.substring(0, 12) + invalidDigit;
      expect(validateThaiID(invalidId)).toBe(false);
    });

    it('should ignore dashes when validating', () => {
      const validId = generateMockThaiID();
      const formattedId = formatThaiID(validId);
      expect(validateThaiID(formattedId)).toBe(true);
    });

    it('should return false for non-numeric characters', () => {
      expect(validateThaiID('abcdefghijklm')).toBe(false);
      expect(validateThaiID('1-abc-00123-45-6')).toBe(false);
    });

    it('should return false for whitespace-padded invalid input', () => {
      expect(validateThaiID('  1234567890123  ')).toBe(false);
    });

    it('should return false for null-like edge cases', () => {
      expect(validateThaiID('0000000000000')).toBe(false);
    });

    it('should ignore spaces and hyphens when validating', () => {
      const validId = generateMockThaiID();
      const spacedId = `${validId[0]} ${validId.slice(1, 5)} ${validId.slice(5, 10)} ${validId.slice(10, 12)} ${validId[12]}`;
      expect(validateThaiID(spacedId)).toBe(true);
    });
  });

  describe('formatThaiID', () => {
    it('should format a 13-digit string correctly', () => {
      expect(formatThaiID('1234567890123')).toBe('1-2345-67890-12-3');
    });

    it('should return the original string if length is not 13', () => {
      expect(formatThaiID('12345')).toBe('12345');
      expect(formatThaiID('')).toBe('');
    });

    it('should return the original string for non-numeric 13-character strings', () => {
      expect(formatThaiID('abcdefghijklm')).toBe('abcdefghijklm');
    });

    it('should handle input with existing dashes', () => {
      expect(formatThaiID('1-2345-67890-12-3')).toBe('1-2345-67890-12-3');
    });
  });

  describe('unformatThaiID', () => {
    it('should remove dashes from a formatted ID', () => {
      expect(unformatThaiID('1-1001-00123-45-6')).toBe('1100100123456');
    });

    it('should remove spaces from an ID', () => {
      expect(unformatThaiID('1 1001 00123 45 6')).toBe('1100100123456');
    });

    it('should return the same string if no dashes', () => {
      expect(unformatThaiID('1100100123456')).toBe('1100100123456');
    });

    it('should handle empty string', () => {
      expect(unformatThaiID('')).toBe('');
    });
  });

  describe('isFormattedThaiID', () => {
    it('should return true for properly formatted ID', () => {
      expect(isFormattedThaiID('1-2345-67890-12-3')).toBe(true);
    });

    it('should return false for unformatted ID', () => {
      expect(isFormattedThaiID('1234567890123')).toBe(false);
    });

    it('should return false for partially formatted ID', () => {
      expect(isFormattedThaiID('1-2345-67890-12')).toBe(false);
      expect(isFormattedThaiID('12345-67890-12-3')).toBe(false);
    });

    it('should return false for empty string', () => {
      expect(isFormattedThaiID('')).toBe(false);
    });
  });

  describe('maskThaiID', () => {
    it('should mask a 13-digit string correctly for PDPA', () => {
      expect(maskThaiID('1234567890123')).toBe('1-2345-XXXXX-XX-3');
    });

    it('should return the original string if length is not 13', () => {
      expect(maskThaiID('12345')).toBe('12345');
    });

    it('should mask a formatted ID', () => {
      expect(maskThaiID('1-2345-67890-12-3')).toBe('1-2345-XXXXX-XX-3');
    });

    it('should return the original string for non-numeric 13-character strings', () => {
      expect(maskThaiID('abcdefghijklm')).toBe('abcdefghijklm');
    });
  });

  describe('generateMockThaiID', () => {
    it('should generate a 13-digit string', () => {
      const id = generateMockThaiID();
      expect(id.length).toBe(13);
    });

    it('should generate a mathematically valid ID', () => {
      const id = generateMockThaiID();
      expect(validateThaiID(id)).toBe(true);
    });

    it('should generate with specified first digit', () => {
      const id = generateMockThaiID(5);
      expect(id.charAt(0)).toBe('5');
      expect(validateThaiID(id)).toBe(true);
    });

    it('should throw ThaiIDError for first digit out of range', () => {
      expect(() => generateMockThaiID(0)).toThrow(ThaiIDError);
      expect(() => generateMockThaiID(9)).toThrow(ThaiIDError);
      expect(() => generateMockThaiID(-1)).toThrow(ThaiIDError);
    });

    it('should throw ThaiIDError for non-integer first digit', () => {
      expect(() => generateMockThaiID(1.5)).toThrow(ThaiIDError);
      expect(() => generateMockThaiID(Number.NaN)).toThrow(ThaiIDError);
      expect(() => generateMockThaiID(Number.POSITIVE_INFINITY)).toThrow(ThaiIDError);
    });

    it('should generate valid IDs with each first digit 1-8', () => {
      for (let d = 1; d <= 8; d++) {
        const id = generateMockThaiID(d);
        expect(id.charAt(0)).toBe(String(d));
        expect(validateThaiID(id)).toBe(true);
      }
    });
  });

  describe('parseThaiID', () => {
    it('should return ThaiID for a valid ID', () => {
      const validId = generateMockThaiID();
      const parsed = parseThaiID(validId);
      expect(parsed).toBe(validId);
    });

    it('should accept formatted ID', () => {
      const validId = generateMockThaiID();
      const formatted = formatThaiID(validId);
      const parsed = parseThaiID(formatted);
      expect(parsed).toBe(validId);
    });

    it('should throw ThaiIDError for an invalid ID', () => {
      expect(() => parseThaiID('12345')).toThrow(ThaiIDError);
      expect(() => parseThaiID('0000000000000')).toThrow(ThaiIDError);
    });

    it('should throw ThaiIDError with the correct error name', () => {
      try {
        parseThaiID('invalid');
      } catch (e) {
        expect(e).toBeInstanceOf(ThaiIDError);
        expect((e as ThaiIDError).name).toBe('ThaiIDError');
      }
    });
  });

  describe('extractThaiIDInfo', () => {
    it('should extract info correctly for a valid ID format', () => {
      let id = '';
      while (id.charAt(0) !== '1') {
        id = generateMockThaiID();
      }

      const info = extractThaiIDInfo(id);
      expect(info.isValid).toBe(true);
      expect(info.personType).toBe('คนที่เกิดและมีสัญชาติเป็นคนไทย และแจ้งเกิดภายในกำหนดเวลา');
      expect(info.provinceCode).toBe(id.substring(1, 3));
      expect(info.districtCode).toBe(id.substring(3, 5));
      expect(info.birthCertificateBookNo).toBe(id.substring(5, 10));
      expect(info.sequenceNo).toBe(id.substring(10, 12));
      expect(info.checkDigit).toBe(id.charAt(12));
    });

    it('should return empty info with isValid=false for invalid length', () => {
      const info = extractThaiIDInfo('123');
      expect(info.isValid).toBe(false);
      expect(info.personType).toBe('Unknown');
      expect(info.provinceCode).toBe('');
      expect(info.provinceName).toBe('');
    });

    it('should include provinceName', () => {
      const id = generateMockThaiID(1);
      const info = extractThaiIDInfo(id);
      if (info.provinceCode in { '10': 1, '11': 1, '12': 1 }) {
        expect(typeof info.provinceName).toBe('string');
        expect(info.provinceName.length).toBeGreaterThan(0);
      }
    });
  });

  describe('getProvinceName', () => {
    it('should return province name for known codes', () => {
      expect(getProvinceName('10')).toBe('กรุงเทพมหานคร');
      expect(getProvinceName('14')).toBe('พระนครศรีอยุธยา');
      expect(getProvinceName('15')).toBe('อ่างทอง');
      expect(getProvinceName('16')).toBe('ลพบุรี');
      expect(getProvinceName('17')).toBe('สิงห์บุรี');
      expect(getProvinceName('18')).toBe('ชัยนาท');
      expect(getProvinceName('19')).toBe('สระบุรี');
      expect(getProvinceName('33')).toBe('ศรีสะเกษ');
      expect(getProvinceName('73')).toBe('นครปฐม');
      expect(getProvinceName('50')).toBe('เชียงใหม่');
      expect(getProvinceName('84')).toBe('สุราษฎร์ธานี');
    });

    it('should map all 77 official DOPA province codes to unique names', () => {
      const codes = [
        '10', '11', '12', '13', '14', '15', '16', '17', '18', '19',
        '20', '21', '22', '23', '24', '25', '26', '27',
        '30', '31', '32', '33', '34', '35', '36', '37', '38', '39',
        '40', '41', '42', '43', '44', '45', '46', '47', '48', '49',
        '50', '51', '52', '53', '54', '55', '56', '57', '58',
        '60', '61', '62', '63', '64', '65', '66', '67',
        '70', '71', '72', '73', '74', '75', '76', '77',
        '80', '81', '82', '83', '84', '85', '86',
        '90', '91', '92', '93', '94', '95', '96',
      ];
      const names = codes.map((c) => getProvinceName(c));
      expect(codes.length).toBe(77);
      expect(names.every((n) => n.length > 0)).toBe(true);
      expect(new Set(names).size).toBe(77);
    });

    it('should return empty string for unknown codes', () => {
      expect(getProvinceName('99')).toBe('');
      expect(getProvinceName('99', 'en')).toBe('');
      expect(getProvinceName('')).toBe('');
      expect(getProvinceName('aa')).toBe('');
    });

    it('should return unique English province names for all 77 DOPA codes', () => {
      const codes = [
        '10', '11', '12', '13', '14', '15', '16', '17', '18', '19',
        '20', '21', '22', '23', '24', '25', '26', '27',
        '30', '31', '32', '33', '34', '35', '36', '37', '38', '39',
        '40', '41', '42', '43', '44', '45', '46', '47', '48', '49',
        '50', '51', '52', '53', '54', '55', '56', '57', '58',
        '60', '61', '62', '63', '64', '65', '66', '67',
        '70', '71', '72', '73', '74', '75', '76', '77',
        '80', '81', '82', '83', '84', '85', '86',
        '90', '91', '92', '93', '94', '95', '96',
      ];
      expect(getProvinceName('10', 'en')).toBe('Bangkok');
      expect(getProvinceName('14', 'en')).toBe('Phra Nakhon Si Ayutthaya');
      expect(getProvinceName('15', 'en')).toBe('Ang Thong');
      expect(getProvinceName('33', 'en')).toBe('Si Sa Ket');
      expect(getProvinceName('73', 'en')).toBe('Nakhon Pathom');

      const names = codes.map((c) => getProvinceName(c, 'en'));
      expect(names.every((n) => n.length > 0)).toBe(true);
      expect(new Set(names).size).toBe(77);
    });
  });

  describe('extractThaiIDInfo provinceNameEn', () => {
    it('should include provinceNameEn matching getProvinceName(code, "en")', () => {
      const id = generateMockThaiID(1);
      const info = extractThaiIDInfo(id);
      expect(info.provinceNameEn).toBe(getProvinceName(info.provinceCode, 'en'));
      expect(info.regionCode).toBe(id.charAt(1));
      expect(info.regionName.length).toBeGreaterThan(0);
      expect(info.regionNameEn.length).toBeGreaterThan(0);
      expect(info.registrationOfficeCode).toBe(id.substring(1, 5));
      expect(info.officeType).toBe('district');
      expect(info.districtName.length).toBeGreaterThan(0);
      expect(info.districtNameEn.length).toBeGreaterThan(0);
      expect(info.personTypeCode).toBe('1');
      expect(info.personTypeEn.length).toBeGreaterThan(0);
      expect(info.expectedCheckDigit).toBe(info.checkDigit);
      expect(extractThaiIDInfo('123').provinceNameEn).toBe('');
      expect(extractThaiIDInfo('123').officeType).toBe('unknown');
    });

    it('should detect municipal office codes (51-99) and expectedCheckDigit for invalid IDs', () => {
      const municipal = extractThaiIDInfo('1109900123456');
      expect(municipal.officeType).toBe('municipality');
      expect(municipal.provinceName).toBe('กรุงเทพมหานคร');
      expect(municipal.districtName).toBe('');

      const valid = generateMockThaiID(1);
      const wrongLast = (Number(valid[12]) + 1) % 10;
      const invalidInfo = extractThaiIDInfo(`${valid.slice(0, 12)}${wrongLast}`);
      expect(invalidInfo.isValid).toBe(false);
      expect(invalidInfo.expectedCheckDigit).toBe(valid[12]);
      expect(invalidInfo.checkDigit).toBe(String(wrongLast));
    });
  });

  describe('district, region, person type lookups and explainThaiID', () => {
    it('should map all 927 official DOPA districts in TH and EN', () => {
      expect(DISTRICT_DATA.length).toBe(927);
      expect(getDistrictName('1001')).toBe('พระนคร');
      expect(getDistrictName('1001', 'en')).toBe('Phra Nakhon');
      expect(getDistrictName('5001')).toBe('เมืองเชียงใหม่');
      expect(getDistrictName('5001', 'en')).toBe('Mueang Chiang Mai');
      expect(getDistrictName('9999')).toBe('');
    });

    it('should look up region names and person type descriptions in TH and EN', () => {
      expect(getRegionName('1')).toContain('กรุงเทพ');
      expect(getRegionName('5', 'en')).toBe('Upper Northern Region');
      expect(getRegionName('0')).toBe('');

      expect(getPersonTypeDescription('1')).toContain('แจ้งเกิดภายในกำหนดเวลา');
      expect(getPersonTypeDescription('1', 'en')).toContain('15 days');
      expect(getPersonTypeDescription('0')).toContain('ไม่มีสถานะทางทะเบียน');
      expect(getPersonTypeDescription('9')).toBe('');
    });

    it('should explain all 6 positions in TH and EN', () => {
      const id = '1100100123456';
      const th = explainThaiID(id, 'th');
      const en = explainThaiID(id, 'en');
      expect(th.map((s) => s.position)).toEqual(['1', '2-3', '4-5', '6-10', '11-12', '13']);
      expect(en.map((s) => s.position)).toEqual(['1', '2-3', '4-5', '6-10', '11-12', '13']);
      expect(th[1].decoded).toContain('กรุงเทพมหานคร');
      expect(th[2].decoded).toContain('พระนคร');
      expect(en[2].decoded).toContain('Phra Nakhon');
      expect(explainThaiID('invalid')).toEqual([]);
    });
  });

  describe('Laser ID helpers', () => {
    it('should validate valid Laser IDs with or without hyphens, spaces, and lowercase', () => {
      expect(validateLaserID('ME0-1234567-89')).toBe(true);
      expect(validateLaserID('ME0123456789')).toBe(true);
      expect(validateLaserID('me0 1234567 89')).toBe(true);
    });

    it('should reject invalid Laser IDs', () => {
      expect(validateLaserID('')).toBe(false);
      expect(validateLaserID('123456789012')).toBe(false);
      expect(validateLaserID('M00-1234567-89')).toBe(false);
      expect(validateLaserID('MEO-1234567-89')).toBe(false);
      expect(validateLaserID('ME0-123456-89')).toBe(false);
      expect(validateLaserID('ME0-1234567-890')).toBe(false);
    });

    it('should format and unformat Laser IDs cleanly', () => {
      expect(formatLaserID('me0123456789')).toBe('ME0-1234567-89');
      expect(formatLaserID('ME0 1234567 89')).toBe('ME0-1234567-89');
      expect(formatLaserID('invalid')).toBe('invalid');
      expect(unformatLaserID('me0-1234567-89')).toBe('ME0123456789');
    });
  });

  describe('ThaiIDError', () => {
    it('should have correct name property', () => {
      const error = new ThaiIDError('test');
      expect(error.name).toBe('ThaiIDError');
      expect(error.message).toBe('test');
    });

    it('should be an instance of Error', () => {
      const error = new ThaiIDError('test');
      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(ThaiIDError);
    });
  });
});