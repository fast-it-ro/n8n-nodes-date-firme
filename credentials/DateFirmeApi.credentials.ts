import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class DateFirmeApi implements ICredentialType {
	name = 'dateFirmeApi';

	displayName = 'Date Firme (MentorSync) API';

	icon = { light: 'file:../nodes/DateFirme/dateFirme.svg', dark: 'file:../nodes/DateFirme/dateFirme.dark.svg' } as const;

	documentationUrl = 'https://github.com/fast-it-ro/n8n-nodes-date-firme?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: 'Your MentorSync key: ms_ followed by 40 hex characters. Get one free by e-mail at https://mentorsync.ro/date-firme#cheie.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	// Checks the key without using up a company lookup.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.mentorsync.ro/v1',
			url: '/license/verify',
			method: 'POST',
			body: {},
		},
	};
}
