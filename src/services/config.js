import conf from '../config/config.js'
import { Client, Databases, Storage, ID, Query } from 'appwrite';

class Services{
    client = new Client;
    databases;
    storage;

    constructor(){
        this.client
            .setEndpoint(conf.endpoint)
            .setProject(conf.projectId);
        this.databases = new Databases(this.client);
        this.storage = new Storage(this.client);
    }

    async createPost({ title, slug, content, imageFile, status, userId}){
        try {
            return await this.databases.createDocument(
                conf.databaseId,
                conf.collectionOrTableId,
                slug,
                {
                    title,
                    content,
                    imageFile,
                    status,
                    userId,

                }
            )
        } catch (error) {
            console.log(error)
        }
    }

    async updatePost(slug, {title, content, imageFile, status}){
        try {
            return await this.databases.updateDocument(
                conf.appwrite.databaseId,
                conf.appwrite.collectionOrTableId,
                slug,
                {
                    title,
                    content,
                    imageFile,
                    status
                }
            )
        } catch (er) {
            console.log(er)
        }
    }

    async deletePost(slug){
        try {
            this.databases.deleteDocument(
                conf.appwrite.databaseId,
                conf.appwrite.collectionOrTableId,
                slug
            )
            return true;
        } catch (error) {
            console.log(error)
            return false;
        }
    }

    async getPost(slug){
        try {
            return await this.databases.getDocument(
                conf.appwrite.databaseId,
                conf.appwrite.collectionOrTableId,
                slug
            )
        } catch (error) {
            console.log(error)
        }
    }

    async  getPosts(queries = [Query.equal("status", "active")]){
        try {
            return await this.databases.listDocuments(
                conf.appwrite.databaseId,
                conf.appwrite.collectionOrTableId,
                queries
            )
        } catch (error) {
            console.log(error)
            return false;
        }
    }

    // File ups

    async uploadFile(fileBlob){
        try {
            return await this.bucket.createFile(
                conf.appwrite.bucketId,
                ID.unique(),
                fileBlob,

            )
        } catch (error) {
            console.log(error)
        }
    }

    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwrite.bucketId,
                fileId                
            )
            return true;
        } catch (error) {
            console.log(error)
            return false
        }
    }

    getFilePreview(fileId){
        this.bucket.getFilePreview(conf.appwrite.bucketId, fileId)
    }
}

const services = new Services();
export default services;