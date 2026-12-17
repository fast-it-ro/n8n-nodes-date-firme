import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

export class DateFirme implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Date Firme',
		name: 'dateFirme',
		icon: { light: 'file:dateFirme.svg', dark: 'file:dateFirme.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{"Get company " + $parameter["cui"]}}',
		description: 'Get Romanian company data by CUI from ANAF',
		defaults: {
			name: 'Date Firme',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'dateFirmeApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.mentorsync.ro/v1',
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Company',
						value: 'company',
					},
				],
				default: 'company',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['company'] } },
				options: [
					{
						name: 'Get',
						value: 'get',
						action: 'Get a company by CUI',
						description:
							'Get the name, trade register number, registered address, VAT and e-Factura status of a Romanian company',
						routing: {
							request: {
								method: 'GET',
								url: '=/firme/{{ toPathSegment($parameter.cui) }}',
							},
						},
					},
				],
				default: 'get',
			},
			{
				displayName: 'CUI',
				name: 'cui',
				type: 'string',
				required: true,
				displayOptions: { show: { resource: ['company'], operation: ['get'] } },
				default: '',
				placeholder: 'RO14399840',
				description: 'Romanian fiscal code (CUI/CIF), with or without the RO prefix',
			},
		],
	};
}
