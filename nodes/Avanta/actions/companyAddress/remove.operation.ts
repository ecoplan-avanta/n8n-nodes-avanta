import { IExecuteFunctions, INodeExecutionData, INodeProperties, NodeApiError } from 'n8n-workflow';
import type { JsonObject } from 'n8n-workflow';

import { updateDisplayOptions } from '../../helpers/displayOptions';
import { prepareErrorData } from '../../helpers/utils';
import { magentoApiRequest } from '../../transport';

const properties: INodeProperties[] = [
	{
		displayName: 'Address ID',
		name: 'address_id',
		type: 'number',
		required: true,
		default: 0,
		description: 'Internal ID of the company address (as returned by "Get Many")',
	},
];

const displayOptions = {
	show: {
		resource: ['companyAddress'],
		operation: ['delete'],
	},
};

export const description = updateDisplayOptions(displayOptions, properties);

const restUrl = '/V1/proline-admin/companyaddress';

export async function execute(this: IExecuteFunctions): Promise<INodeExecutionData[]> {
	const returnData: INodeExecutionData[] = [];
	for (let i = 0; i < this.getInputData().length; i++) {
		try {
			const addressId = this.getNodeParameter('address_id', i) as number;
			await magentoApiRequest.call(this, 'DELETE', restUrl + '/' + addressId);
			returnData.push({ json: { deleted: true } });
		} catch (error) {
			if (this.continueOnFail()) {
				returnData.push(...prepareErrorData.call(this, error, i));
			} else {
				throw new NodeApiError(this.getNode(), error as JsonObject);
			}
		}
	}
	return returnData;
}
