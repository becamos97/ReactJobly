import axios from "axios";

const BASE_URL = process.env.REACT_APP_BASE_URL || "http://localhost:3001";

/** Centralized API helper for Jobly */
class JoblyApi {
  static token = null;

  static setToken(token) {
    JoblyApi.token = token;
  }

  static async request(endpoint, data = {}, method = "get") {
    const url = `${BASE_URL}/${endpoint}`;
    const headers = JoblyApi.token ? { Authorization: `Bearer ${JoblyApi.token}` } : {};
    const params = method === "get" ? data : undefined;

    try {
      const res = await axios({ url, method, data, params, headers });
      return res.data;
    } catch (err) {
      const message = err?.response?.data?.error?.message || "API Error";
      throw Array.isArray(message) ? message : [message];
    }
  }

  // Auth
  static async login(credentials) {
    const { token } = await this.request("auth/token", credentials, "post");
    return token;
  }

  static async signup(data) {
    const { token } = await this.request("auth/register", data, "post");
    return token;
  }

  // Users
  static async getCurrentUser(username) {
    const { user } = await this.request(`users/${username}`);
    return user;
  }

  static async saveProfile(username, data) {
    const { user } = await this.request(`users/${username}`, data, "patch");
    return user;
  }

  static async applyToJob(username, jobId) {
    const res = await this.request(`users/${username}/jobs/${jobId}`, {}, "post");
    return res.applied; // jobId
  }

  // Companies
  static async getCompanies(searchTerm) {
    const params = searchTerm ? { name: searchTerm } : {};
    const { companies } = await this.request("companies", params);
    return companies;
  }

  static async getCompany(handle) {
    const { company } = await this.request(`companies/${handle}`);
    return company;
  }

  // Jobs
  static async getJobs(searchTerm) {
    const params = searchTerm ? { title: searchTerm } : {};
    const { jobs } = await this.request("jobs", params);
    return jobs;
  }
}

export default JoblyApi;