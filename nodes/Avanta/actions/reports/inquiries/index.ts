/*
 * Copyright (c) 2026 by ECOPLAN E-Commerce GmbH
 *
 * This software is protected by copyright.
 * Decompiling or modifying the source code, as well as using the
 * software beyond the licensed scope, is prohibited.
 * Violations will be prosecuted.
 */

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
                resource: ['inquiries'],
            },
        },
        options: [
            {
                name: 'Create or Update',
                value: 'create',
                description: 'Create a new inquiry, or update it if it already exists',
                action: 'Create or update an inquiry',
                since: '3.5',
            },
            {
                name: 'Get Many',
                value: 'getAll',
                description: 'Retrieve a list of inquiries',
                action: 'Retrieve a list of inquiries',
            },
        ],
        default: 'create',
    },
    ...create.description,
    ...getAll.description
];
