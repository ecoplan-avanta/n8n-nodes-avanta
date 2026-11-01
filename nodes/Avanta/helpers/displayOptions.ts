import { INodeProperties } from 'n8n-workflow';

type DisplayOptions = NonNullable<INodeProperties['displayOptions']>;

/**
 * Adds the operation's display conditions to each property. `show` and `hide` are merged per key,
 * so conditions defined on the property itself (e.g. `returnAll`, `filterType`) are kept.
 */
export function updateDisplayOptions<
	T extends { displayOptions?: INodeProperties['displayOptions'] },
>(displayOptions: INodeProperties['displayOptions'], properties: T[]): T[] {
	return properties.map((property) => {
		const own: DisplayOptions = property.displayOptions ?? {};
		const added: DisplayOptions = displayOptions ?? {};
		return {
			...property,
			displayOptions: {
				...own,
				...added,
				...(own.show || added.show ? { show: { ...own.show, ...added.show } } : {}),
				...(own.hide || added.hide ? { hide: { ...own.hide, ...added.hide } } : {}),
			},
		};
	});
}
