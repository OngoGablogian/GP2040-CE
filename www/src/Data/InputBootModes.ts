import {
	InputMode,
	InputModeDeviceType,
	SwitchProControllerType,
	Switch2ProIdentity,
} from '@proto/enums';

export type InputModeGroup = 'primary' | 'sony' | 'nintendo' | 'microsoft' | 'mini';

export type InputModeOptions = {
	labelKey: string;
	value: InputMode;
	group: InputModeGroup;
	required: string[];
	optional: string[];
	authentication: string[];
	deviceTypes: InputModeDeviceType[];
	keyboardInterface?: boolean; // the keyboard interface can follow the mode's own
};

export const INPUT_MODE_OPTIONS: InputModeOptions[] = [
	{
		labelKey: 'input-mode-options.xinput',
		value: InputMode.INPUT_MODE_XINPUT,
		group: 'primary',
		optional: ['usb'],
		authentication: ['none', 'usb'],
		deviceTypes: [
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_GAMEPAD,
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_WHEEL,
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_GUITAR,
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_DRUM,
		],
		required: [],
		keyboardInterface: true,
	},
	{
		labelKey: 'input-mode-options.nintendo-switch',
		value: InputMode.INPUT_MODE_SWITCH,
		group: 'nintendo',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
	},
	{
		labelKey: 'input-mode-options.ps3',
		value: InputMode.INPUT_MODE_PS3,
		group: 'sony',
		deviceTypes: [
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_GAMEPAD,
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_GAMEPAD_ALT,
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_WHEEL,
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_GUITAR,
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_DRUM,
		],
		required: [],
		optional: [],
		authentication: [],
	},
	{
		labelKey: 'input-mode-options.keyboard',
		value: InputMode.INPUT_MODE_KEYBOARD,
		group: 'primary',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
	},
	{
		labelKey: 'input-mode-options.ps4',
		value: InputMode.INPUT_MODE_PS4,
		group: 'sony',
		optional: ['usb'],
		authentication: ['none', 'key', 'usb'],
		deviceTypes: [
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_GAMEPAD,
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_WHEEL,
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_HOTAS,
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_GUITAR,
			InputModeDeviceType.INPUT_MODE_DEVICE_TYPE_DRUM,
		],
		required: [],
	},
	{
		labelKey: 'input-mode-options.xbone',
		value: InputMode.INPUT_MODE_XBONE,
		group: 'microsoft',
		required: ['usb'],
		optional: [],
		authentication: [],
		deviceTypes: [],
	},
	{
		labelKey: 'input-mode-options.mdmini',
		value: InputMode.INPUT_MODE_MDMINI,
		group: 'mini',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
	},
	{
		labelKey: 'input-mode-options.neogeo',
		value: InputMode.INPUT_MODE_NEOGEO,
		group: 'mini',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
	},
	{
		labelKey: 'input-mode-options.pcemini',
		value: InputMode.INPUT_MODE_PCEMINI,
		group: 'mini',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
	},
	{
		labelKey: 'input-mode-options.egret',
		value: InputMode.INPUT_MODE_EGRET,
		group: 'mini',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
	},
	{
		labelKey: 'input-mode-options.astro',
		value: InputMode.INPUT_MODE_ASTRO,
		group: 'mini',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
	},
	{
		labelKey: 'input-mode-options.psclassic',
		value: InputMode.INPUT_MODE_PSCLASSIC,
		group: 'mini',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
	},
	{
		labelKey: 'input-mode-options.xboxoriginal',
		value: InputMode.INPUT_MODE_XBOXORIGINAL,
		group: 'microsoft',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
	},
	{
		labelKey: 'input-mode-options.ps5',
		value: InputMode.INPUT_MODE_PS5,
		group: 'sony',
		optional: ['usb'],
		authentication: ['none', 'usb'],
		deviceTypes: [],
		required: [],
	},
	{
		labelKey: 'input-mode-options.generic',
		value: InputMode.INPUT_MODE_GENERIC,
		group: 'primary',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
		keyboardInterface: true,
	},
	{
		labelKey: 'input-mode-options.nintendo-switch-pro',
		value: InputMode.INPUT_MODE_SWITCH_PRO,
		group: 'nintendo',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
	},
	{
		labelKey: 'input-mode-options.nintendo-switch2-pro',
		value: InputMode.INPUT_MODE_SWITCH2_PRO,
		group: 'nintendo',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
	},
	{
		labelKey: 'input-mode-options.sinput',
		value: InputMode.INPUT_MODE_SINPUT,
		group: 'primary',
		required: [],
		optional: [],
		authentication: [],
		deviceTypes: [],
		keyboardInterface: true,
	},
];

export const SWITCH_PRO_CONTROLLER_TYPES = [
	{
		labelKey: 'pro',
		value: SwitchProControllerType.SWITCH_PRO_CONTROLLER_TYPE_PRO,
	},
	{
		labelKey: 'snes',
		value: SwitchProControllerType.SWITCH_PRO_CONTROLLER_TYPE_SNES,
	},
	{
		labelKey: 'super-famicom',
		value: SwitchProControllerType.SWITCH_PRO_CONTROLLER_TYPE_SUPER_FAMICOM,
	},
	{
		labelKey: 'n64',
		value: SwitchProControllerType.SWITCH_PRO_CONTROLLER_TYPE_N64,
	},
	{
		labelKey: 'genesis',
		value: SwitchProControllerType.SWITCH_PRO_CONTROLLER_TYPE_GENESIS,
	},
	{
		labelKey: 'mega-drive',
		value: SwitchProControllerType.SWITCH_PRO_CONTROLLER_TYPE_MEGA_DRIVE,
	},
	{
		labelKey: 'nes',
		value: SwitchProControllerType.SWITCH_PRO_CONTROLLER_TYPE_NES,
	},
	{
		labelKey: 'famicom-i',
		value: SwitchProControllerType.SWITCH_PRO_CONTROLLER_TYPE_FAMICOM_I,
	},
	{
		labelKey: 'famicom-ii',
		value: SwitchProControllerType.SWITCH_PRO_CONTROLLER_TYPE_FAMICOM_II,
	},
	{
		labelKey: 'joycon-left',
		value: SwitchProControllerType.SWITCH_PRO_CONTROLLER_TYPE_JOYCON_LEFT,
	},
	{
		labelKey: 'joycon-right',
		value: SwitchProControllerType.SWITCH_PRO_CONTROLLER_TYPE_JOYCON_RIGHT,
	},
	{
		labelKey: 'joycon-pair',
		value: SwitchProControllerType.SWITCH_PRO_CONTROLLER_TYPE_JOYCON_PAIR,
	},
];

export const SWITCH2_PRO_IDENTITIES = [
	{ labelKey: 'pro2', value: Switch2ProIdentity.SWITCH2_PRO_IDENTITY_PRO },
	{
		labelKey: 'gamecube',
		value: Switch2ProIdentity.SWITCH2_PRO_IDENTITY_GAMECUBE,
	},
	{
		labelKey: 'joycon2-left',
		value: Switch2ProIdentity.SWITCH2_PRO_IDENTITY_JOYCON2_LEFT,
	},
	{
		labelKey: 'joycon2-right',
		value: Switch2ProIdentity.SWITCH2_PRO_IDENTITY_JOYCON2_RIGHT,
	},
];

// A boot mode is an InputMode in the low byte and, for Switch Pro and Switch 2
// Pro, the controller type in the next. Keep in sync with headers/inputmodes.h
export type BootModeOption = Omit<InputModeOptions, 'value'> & {
	value: number;
	typeLabelKey?: string; // shown in parentheses after the mode
};

// Type 0 is the Pro Controller in both modes, which the plain mode covers
const typedBootModes = (
	mode: InputMode,
	labelKey: string,
	typeLabels: string,
	types: { labelKey: string; value: number }[],
): BootModeOption[] =>
	types
		.filter(({ value }) => value !== 0)
		.map((type) => ({
			labelKey,
			typeLabelKey: `${typeLabels}.${type.labelKey}`,
			value: mode | (type.value << 8),
			group: 'nintendo',
			required: [],
			optional: [],
			authentication: [],
			deviceTypes: [],
		}));

export const SWITCH_PRO_BOOT_MODES = typedBootModes(
	InputMode.INPUT_MODE_SWITCH_PRO,
	'input-mode-options.nintendo-switch-pro',
	'switch-pro-controller-type-options',
	SWITCH_PRO_CONTROLLER_TYPES,
);

export const SWITCH2_PRO_BOOT_MODES = typedBootModes(
	InputMode.INPUT_MODE_SWITCH2_PRO,
	'input-mode-options.nintendo-switch2-pro',
	'switch2-pro-identity-options',
	SWITCH2_PRO_IDENTITIES,
);

export const BOOT_MODE_OPTIONS: BootModeOption[] = INPUT_MODE_OPTIONS.flatMap(
	(option): BootModeOption[] => {
		switch (option.value) {
			case InputMode.INPUT_MODE_SWITCH_PRO:
				return [option, ...SWITCH_PRO_BOOT_MODES];
			case InputMode.INPUT_MODE_SWITCH2_PRO:
				return [option, ...SWITCH2_PRO_BOOT_MODES];
			default:
				return [option];
		}
	},
);
