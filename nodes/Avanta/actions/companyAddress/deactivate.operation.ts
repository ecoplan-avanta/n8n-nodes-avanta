import {
	IDataObject,
	IExecuteFunctions,
	INodeExecutionData,
	INodeProperties,
	NodeApiError
} from 'n8n-workflow';
import type { JsonObject } from 'n8n-workflow';

import {isAvantaVersionAtLeast} from '../../helpers/avantaVersion';
import {updateDisplayOptions} from '../../helpers/displayOptions';
import {prepareErrorData} from "../../helpers/utils";
import {magentoApiRequest} from "../../transport";

// Renamed in avanta v3.9 (AVANTA-5295)
const restUrlAllowlist = '/V1/proline-admin/company/disablebyallowlistexternal';
const restUrlLegacy = '/V1/proline-admin/company/disablebywhitelistexternal';

const properties: INodeProperties[] = [
	{
		displayName: 'Customer ID',
		name: 'customer_id',
		type: 'string',
		displayOptions: {
			show: {
				resource: ['company'],
				operation: ['deactivate'],
			},
		},
		default: '',
	}
];

const displayOptions = {
	show: {
		resource: ['company'],
		operation: ['deactivate'],
	},
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(
	this: IExecuteFunctions
): Promise<INodeExecutionData[]> {
	const returnData: INodeExecutionData[] = [];
	let data = [];
	for (let i = 0; i < this.getInputData().length; i++) {
		data.push(this.getNodeParameter('customer_id', i) as string);
	}
	const restUrl = isAvantaVersionAtLeast.call(this, '3.9') ? restUrlAllowlist : restUrlLegacy;
	try {
		let responseData = await magentoApiRequest.call(this, 'POST', restUrl, {
			'externalIds': data
		});
		const executionData = this.helpers.constructExecutionMetaData(
			this.helpers.returnJsonArray(responseData as IDataObject[]),
			{itemData: {item: 0}},
		);
		returnData.push(...executionData);
	} catch (error) {
		if (this.continueOnFail()) {
			returnData.push(...prepareErrorData.call(this, error, 0));
		} else {
			throw new NodeApiError(this.getNode(), error as JsonObject);
		}
	}
	return returnData;
}
