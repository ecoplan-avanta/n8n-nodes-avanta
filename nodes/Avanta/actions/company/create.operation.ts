import {
    IExecuteFunctions,
    INodeExecutionData,
    NodeApiError
} from 'n8n-workflow';
import type { JsonObject } from 'n8n-workflow';

import {updateDisplayOptions} from '../../helpers/displayOptions';
import type {AvantaProperty} from '../../helpers/avantaVersion';
import type {Company} from "../../transport";
import {formatExtensionAttributes, prepareErrorData} from "../../helpers/utils";
import {createApiRequest} from "../../transport";

const properties: AvantaProperty[] = [
    {
        displayName: 'Customer ID',
        name: 'customer_id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['create'],
            },
        },
        description: 'Customer ID of the company',
    },
    {
        displayName: 'Name',
        name: 'name',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['create'],
            },
        },
        description: 'Name of the company',
    },
    {
        displayName: 'Status',
        name: 'status',
        type: 'boolean',
        required: true,
        default: true,
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['create'],
            },
        }
    },
    {
        displayName: 'External Company Customer Group ID',
        name: 'external_company_customergroup_id',
        type: 'string',
        required: true,
        default: '',
        until: '3.7',
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['create'],
            },
        }
    },
    {
        displayName: 'External Company Customer Group IDs',
        name: 'external_company_customergroup_ids',
        type: 'string',
        default: '',
        description: 'External IDs of the company customer groups, comma-separated (e.g. 101,102). Leave empty to use the default group.',
        since: '3.7',
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['create'],
            },
        }
    },
    {
        displayName: 'External SalesOrg ID',
        name: 'external_sales_org_id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['create'],
            },
        }
    },
    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        displayOptions: {
            show: {
                resource: ['company'],
                operation: ['create'],
            },
        },
        options: [
            {
                displayName: 'Alias',
                name: 'alias',
                type: 'string',
                default: '',
            },
            {
                displayName: 'Duns',
                name: 'duns',
                type: 'string',
                default: '',
            },
            {
                displayName: 'Email',
                name: 'email',
                type: 'string',
                placeholder: 'name@email.com',
                default: '',
            },
            {
                displayName: 'Extension Attributes',
                name: 'extension_attributes',
                type: 'fixedCollection',
                typeOptions: {
                    multipleValues: true,
                },
                default: {},
                placeholder: 'Add Extension Attribute',
                options: [
                    {
                        displayName: 'Extension Attribute',
                        name: 'extension_attribute',
                        values: [
                            {
                                displayName: 'Extension Attribute Name or ID',
                                name: 'attribute_code',
                                type: 'options',
                                description: 'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
                                typeOptions: {
                                    loadOptionsMethod: 'getExtensionAttributes',
                                },
                                default: '',
                            },
                            {
                                displayName: 'Value',
                                name: 'value',
                                type: 'string',
                                default: '',
                            },
                        ],
                    },
                ],
            },
            {
                displayName: 'Interim Account',
                name: 'interim_account',
                type: 'number',
                default: 1,
            },
            {
                displayName: 'Internet',
                name: 'internet',
                type: 'string',
                default: '',
            },
            {
                displayName: 'Logo',
                name: 'logo',
                type: 'string',
                default: '',
            },
            {
                displayName: 'Store Group Name or ID',
                name: 'group_id',
                type: 'options',
                description:
                    'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
                typeOptions: {
                    loadOptionsMethod: 'getStoreGroups',
                },
                default: '',
            },
            {
                displayName: 'Telephone',
                name: 'telephone',
                type: 'string',
                default: '',
            },
            {
                displayName: 'Vat ID',
                name: 'vat_id',
                type: 'string',
                default: '',
            },
        ]
    },
];

const displayOptions = {
    show: {
        resource: ['company'],
        operation: ['create'],
    },
};

export const description = updateDisplayOptions(displayOptions, properties);

const restUrl = '/V1/proline-admin/company';

export async function execute(
    this: IExecuteFunctions
): Promise<INodeExecutionData[]> {
    const bulk = this.getNodeParameter('bulk', 0) as boolean;
    const items = this.getInputData();
    const data = [];
    const returnData: INodeExecutionData[] = [];
    for (let i = 0; i < items.length; i++) {
        try {
            const name = this.getNodeParameter('name', i) as string;
            const customer_id = this.getNodeParameter('customer_id', i) as string;
            const status = this.getNodeParameter('status', i) as boolean ? 1 : 0;
            const external_sales_org_id = this.getNodeParameter('external_sales_org_id', i) as string;
            let additionalFields = this.getNodeParameter(
                'additionalFields',
                i,
            );

            additionalFields = formatExtensionAttributes.call(this, additionalFields);
            let company = {
                'company': {} as Company
            }
            company.company = {
                name: name,
                customer_id: customer_id,
                status: status
            };
            company.company = {...company.company, ...additionalFields};

            company.company.extension_attributes = {
                ...company.company.extension_attributes, ...{
                    'external_sales_org_id': external_sales_org_id
                }
            };

            // Only the field matching the selected shop version is visible (since/until); hidden ones are not set
            for (const name of ['external_company_customergroup_id', 'external_company_customergroup_ids']) {
                const value = this.getNodeParameter(name, i, '') as string;
                if (value) {
                    company.company.extension_attributes[name] = value;
                }
            }

            if (!('group_id' in company.company)) {
                company.company.group_id = 1
            }

            if (!('company_role_id' in company.company)) {
                company.company.company_role_id = 1
            }

            if (!bulk) {
                const executionData = await createApiRequest.call(this, company, restUrl, false, i);
                returnData.push(...executionData);
            } else {
                data.push(company);
            }
        } catch (error) {
            if (this.continueOnFail()) {
                returnData.push(...prepareErrorData.call(this, error, i));
                continue;
            }

            throw new NodeApiError(this.getNode(), error as JsonObject);
        }
    }
    if (bulk && data.length > 0) {
        try {
            const executionData = await createApiRequest.call(this, data, restUrl);
            returnData.push(...executionData);
        } catch (error) {
            if (this.continueOnFail()) {
                returnData.push(...prepareErrorData.call(this, error, 0));
            } else {
                throw new NodeApiError(this.getNode(), error as JsonObject);
            }
        }
    }
    return returnData;
}
