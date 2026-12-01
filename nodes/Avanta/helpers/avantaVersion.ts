import type {
	IExecuteFunctions,
	INodeProperties,
	INodePropertyCollection,
	INodePropertyOptions,
} from 'n8n-workflow';

/** Supported avanta versions, oldest first (the first one also covers older shops). Append new versions at the end. */
export const AVANTA_VERSIONS = ['3.4', '3.5', '3.6', '3.7', '3.8', '3.9'] as const;
export type AvantaVersion = (typeof AVANTA_VERSIONS)[number];
const LATEST: AvantaVersion = AVANTA_VERSIONS[AVANTA_VERSIONS.length - 1];

/** `since`: available from this avanta version on, `until`: only available before this version */
type Versioned = { since?: AvantaVersion; until?: AvantaVersion };

export type AvantaPropertyOption = INodePropertyOptions & Versioned;
export type AvantaProperty = Omit<INodeProperties, 'options'> &
	Versioned & {
		options?: Array<
			| AvantaPropertyOption
			| AvantaProperty
			| (Omit<INodePropertyCollection, 'values'> & { values: AvantaProperty[] })
		>;
	};

const position = (version: AvantaVersion) => AVANTA_VERSIONS.indexOf(version);

function supports({ since, until }: Versioned, version: AvantaVersion): boolean {
	return (
		(!since || position(version) >= position(since)) &&
		(!until || position(version) < position(until))
	);
}

function withHint<T extends { description?: string }>(item: T, { since, until }: Versioned): T {
	const hint = since
		? `(available from avanta v${since})`
		: until
		? `(avanta before v${until})`
		: '';
	return hint ? { ...item, description: [item.description, hint].filter(Boolean).join(' ') } : item;
}

/** Shows the property only for the given versions; fields inside collections reference the selector via the root path */
function showFor(
	property: INodeProperties,
	versions: AvantaVersion[],
	nested: boolean,
): INodeProperties {
	const key = nested ? '/avantaVersion' : 'avantaVersion';
	return {
		...property,
		displayOptions: {
			...property.displayOptions,
			show: { ...property.displayOptions?.show, [key]: versions },
		},
	};
}

function convert(item: AvantaProperty, nested: boolean): INodeProperties[] {
	const { since, until, ...rest } = item;
	let property = rest as INodeProperties;
	if (since || until) {
		const versions = AVANTA_VERSIONS.filter((version) => supports({ since, until }, version));
		property = showFor(withHint(property, { since, until }), versions, nested);
	}

	const options = (property.options ?? []) as any[];

	// n8n cannot hide single dropdown options, so the dropdown gets one copy per version
	const isDropdown = property.type === 'options' || property.type === 'multiOptions';
	if (isDropdown && options.some((option) => option.since || option.until)) {
		return AVANTA_VERSIONS.map((version) => {
			const visible = options
				.filter((option) => supports(option, version))
				.map(({ since, until, ...option }) => withHint(option, { since, until }));
			const keepsDefault = visible.some((option) => option.value === property.default);
			// switching the version selects this default; prefer a reading operation over e.g. "Delete"
			const fallback =
				visible.find((option) => String(option.value).startsWith('get')) ?? visible[0];
			const defaultValue = keepsDefault ? property.default : fallback?.value;
			return showFor({ ...property, options: visible, default: defaultValue }, [version], nested);
		}).filter((copy) => copy.options?.length);
	}

	// fields inside collections and fixedCollection groups can be versioned, too
	if (property.type === 'collection') {
		return [{ ...property, options: options.flatMap((field) => convert(field, true)) }];
	}
	if (property.type === 'fixedCollection') {
		return [
			{
				...property,
				options: options.map((group) => ({
					...group,
					values: group.values.flatMap((field: AvantaProperty) => convert(field, true)),
				})),
			},
		];
	}
	return [property];
}

/** Turns `since` / `until` into display conditions on the version selector. Applied once to the node description. */
export function applyAvantaVersions(properties: AvantaProperty[]): INodeProperties[] {
	return properties.flatMap((property) => convert(property, false));
}

// Product name is always lowercase "avanta"; kept as a named constant because the display-name
// linter rule would otherwise force title case.
const VERSION_SELECTOR_NAME = 'avanta Version';

const versionSelector: INodeProperties = {
	displayName: VERSION_SELECTOR_NAME,
	name: 'avantaVersion',
	type: 'options',
	noDataExpression: true,
	options: [...AVANTA_VERSIONS].reverse().map((version) => ({
		name: version === AVANTA_VERSIONS[0] ? `${version} or Older` : version,
		value: version,
	})),
	default: LATEST,
	description:
		'Version of the connected avanta shop. Only fields and operations supported by this version are shown.',
};

/**
 * n8n does not store a parameter that equals its default, so an existing node follows a changed default.
 * Every node version therefore pins the default it was released with: node version 1 keeps avanta 3.6,
 * 1.1 keeps 3.8, new nodes (1.2) start with the latest version. Raise the node version when a new avanta
 * version changes behaviour at runtime, and pin the previous latest version here.
 */
export const avantaVersionProperties: INodeProperties[] = [
	{ ...versionSelector, default: '3.6', displayOptions: { show: { '@version': [1] } } },
	{ ...versionSelector, default: '3.8', displayOptions: { show: { '@version': [1.1] } } },
	{ ...versionSelector, displayOptions: { show: { '@version': [{ _cnd: { gte: 1.2 } }] } } },
];

/** Version of the connected shop as selected on the node */
export function getAvantaVersion(this: IExecuteFunctions, itemIndex = 0): AvantaVersion {
	const value = this.getNodeParameter('avantaVersion', itemIndex, LATEST) as string;
	return (AVANTA_VERSIONS as readonly string[]).includes(value)
		? (value as AvantaVersion)
		: AVANTA_VERSIONS[0];
}

/** True if the selected shop version is the given version or newer, e.g. to choose between renamed endpoints */
export function isAvantaVersionAtLeast(
	this: IExecuteFunctions,
	version: AvantaVersion,
	itemIndex = 0,
): boolean {
	return position(getAvantaVersion.call(this, itemIndex)) >= position(version);
}
