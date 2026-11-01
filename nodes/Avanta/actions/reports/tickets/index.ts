import type {AvantaProperty} from '../../../helpers/avantaVersion';

import * as create from './create.operation';
import * as getAll from './getAll.operation';

export {create,getAll};

export const description: AvantaProperty[] = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: ['tickets'],
            },
        },
        options: [
            {
                name: 'Create or Update',
                value: 'create',
                description: 'Create a new ticket, or update it if it already exists',
                action: 'Create or update a ticket',
                since: '3.6',
            },
            {
                name: 'Get Many',
                value: 'getAll',
                description: 'Retrieve a list of tickets',
                action: 'Retrieve a list of tickets',
            },
        ],
        default: 'create',
    },
    ...create.description,
    ...getAll.description
];
