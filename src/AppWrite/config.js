import config from "../env_config/env_config";
import { Client, ID, TablesDB, Storage, Query } from "appwrite";

export class Service {
	client = new Client();
	tablesDB;
	storage;

	constructor() {
		this.client
			.setEndpoint(config.appwriteUrl)
			.setProject(config.appwriteProjectId);
		this.tablesDB = new TablesDB(this.client);
		this.storage = new Storage(this.client);
	}

	async createPost({ title, slug, content, featuredImage, status, userId }) {
		try {
			return await this.tablesDB.createRow({
				databaseId: config.appwriteDatabaseId,
				tableId: config.appwriteCollectionId,
				rowId: slug,
				data: { title, content, featuredImage, status, userId },
			});
		} catch (error) {
			console.log("Appwrite service :: createPost :: error", error);
			return null;
		}
	}

	async updatePost(
		currentSlug,
		{ title, slug = currentSlug, content, featuredImage, status },
	) {
		try {
			if (slug === currentSlug) {
				return await this.tablesDB.updateRow({
					databaseId: config.appwriteDatabaseId,
					tableId: config.appwriteCollectionId,
					rowId: currentSlug,
					data: { title, content, featuredImage, status },
				});
			}

			const currentPost = await this.tablesDB.getRow({
				databaseId: config.appwriteDatabaseId,
				tableId: config.appwriteCollectionId,
				rowId: currentSlug,
			});

			const updatedPost = await this.tablesDB.createRow({
				databaseId: config.appwriteDatabaseId,
				tableId: config.appwriteCollectionId,
				rowId: slug,
				data: {
					title,
					content,
					featuredImage:
						featuredImage ?? currentPost.featuredImage,
					status,
					userId: currentPost.userId,
				},
			});

			try {
				await this.tablesDB.deleteRow({
					databaseId: config.appwriteDatabaseId,
					tableId: config.appwriteCollectionId,
					rowId: currentSlug,
				});
			} catch (error) {
				console.log(
					"Appwrite service :: updatePost :: could not delete old slug",
					error,
				);
			}

			return updatedPost;
		} catch (error) {
			console.log("Appwrite service :: updatePost :: error", error);
			return null;
		}
	}

	async deletePost(slug) {
		try {
			await this.tablesDB.deleteRow({
				databaseId: config.appwriteDatabaseId,
				tableId: config.appwriteCollectionId,
				rowId: slug,
			});
			return true;
		} catch (error) {
			console.log("Appwrite service :: deletePost :: error", error);
			return null;
		}
	}

	async getPost(slug) {
		try {
			return await this.tablesDB.getRow({
				databaseId: config.appwriteDatabaseId,
				tableId: config.appwriteCollectionId,
				rowId: slug,
			});
		} catch (error) {
			console.log("Appwrite service :: getPost :: error", error);
			return null;
		}
	}

	async getPosts(queries = [Query.equal("status", "active")]) {
		try {
			return await this.tablesDB.listRows({
				databaseId: config.appwriteDatabaseId,
				tableId: config.appwriteCollectionId,
				queries,
			});
		} catch (error) {
			console.log("Appwrite service :: getPosts :: error", error);
			return null;
		}
	}

	async uploadFile(file) {
		try {
			return await this.storage.createFile({
				bucketId: config.appwriteBucketId,
				fileId: ID.unique(),
				file,
			});
		} catch (error) {
			console.log("Appwrite service :: uploadFile :: error", error);
			return null;
		}
	}

	async deleteFile(fileId) {
		try {
			await this.storage.deleteFile({
				bucketId: config.appwriteBucketId,
				fileId,
			});
			return true;
		} catch (error) {
			console.log("Appwrite service :: deleteFile :: error", error);
			return null;
		}
	}

	getFilePreview(fileId) {
		return this.storage.getFileView({
			bucketId: config.appwriteBucketId,
			fileId,
		});
	}
}

const service = new Service();
export default service;
