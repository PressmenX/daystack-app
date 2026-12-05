import {
  MAX_ACTIVITY_NAME_LENGTH,
  TIME_INPUT_REGEX,
} from '../../constants/appConstants';
import { UI_MESSAGES } from '../../constants/messages';

export const MAX_ACTIVITIES_PER_FORM = 10;

export const ACTIVITY_NAME_VALIDATION = {
  required: UI_MESSAGES.ACTIVITY.NAME_REQUIRED,
  validate: (value: string) =>
    value.trim().length > 0 || UI_MESSAGES.ACTIVITY.NAME_REQUIRED,
  maxLength: {
    value: MAX_ACTIVITY_NAME_LENGTH,
    message: UI_MESSAGES.ACTIVITY.NAME_MAX,
  },
};

export const ACTIVITY_START_TIME_VALIDATION = {
  validate: (value: string) =>
    !value ||
    TIME_INPUT_REGEX.test(value) ||
    UI_MESSAGES.ACTIVITY.START_TIME_INVALID,
};
