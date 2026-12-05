import {
  MAX_ACTIVITY_NAME_LENGTH,
  TIME_INPUT_REGEX,
} from '../../constants/appConstants';

export const MAX_ACTIVITIES_PER_FORM = 10;

const NAME_REQUIRED_MESSAGE = 'Nama aktivitas wajib diisi.';
const NAME_MAX_MESSAGE = 'Nama aktivitas maksimal 120 karakter.';
const START_TIME_INVALID_MESSAGE = 'Format jam tidak valid.';

export const ACTIVITY_NAME_VALIDATION = {
  required: NAME_REQUIRED_MESSAGE,
  validate: (value: string) =>
    value.trim().length > 0 || NAME_REQUIRED_MESSAGE,
  maxLength: {
    value: MAX_ACTIVITY_NAME_LENGTH,
    message: NAME_MAX_MESSAGE,
  },
};

export const ACTIVITY_START_TIME_VALIDATION = {
  validate: (value: string) =>
    !value ||
    TIME_INPUT_REGEX.test(value) ||
    START_TIME_INVALID_MESSAGE,
};
