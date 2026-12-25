import config from "../env_config/env_config";
import { Client, Account, ID } from "appwrite";

export class AuthService {
	client = new Client();
	account;

	constructor() {
		this.client
			.setEndpoint(config.appwriteUrl)
			.setProject(config.appwriteProjectId);

		this.account = new Account(this.client);
	}

	async createAccount({ email, password, name }) {
		try {
			await this.account.create({
				userId: ID.unique(),
				email,
				password,
				name,
			});
			return await this.login({ email, password });
		} catch (error) {
			console.error("Appwrite service :: createAccount :: error", error);
			throw error;
		}
	}

	async login({ email, password }) {
		try {
			return await this.account.createEmailPasswordSession({
				email,
				password,
			});
		} catch (error) {
			console.error("Appwrite service :: login :: error", error);
			throw error;
		}
	}

	async getCurrentUser() {
		try {
			return await this.account.get();
		} catch (error) {
			if (error?.code !== 401) {
				console.error(
					"Appwrite service :: getCurrentUser :: error",
					error,
				);
			}
			return null;
		}
	}

	async logout() {
		try {
			await this.account.deleteSessions();
		} catch (error) {
			console.error("Appwrite service :: logout :: error", error);
		}
	}
}

const authService = new AuthService();

export default authService;
