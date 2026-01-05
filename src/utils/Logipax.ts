import axios from "axios";
import z from "zod";

/* ************************************************************************** */
/*                              TYPE DEFINITIONS                              */
/* ************************************************************************** */

type LogipaxResult = { data: any[]; error: null } | { data: null; error: Error };

/* ************************************************************************** */
/*                       LOGIPAX ENVIRONMENT VARIABLES                        */
/* ************************************************************************** */

const AUTH_DATA = {
  grant_type: process.env.GRANT_TYPE ?? "",
  username: process.env.USERNAME ?? "",
  password: process.env.PASSWORD ?? "",
  base_name: process.env.BASE_NAME ?? "",
  base_user: process.env.BASE_USER ?? "",
  base_password: process.env.BASE_PASSWORD ?? "",
  base_server: process.env.BASE_SERVER ?? "",
};

/* ************************************************************************** */
/*                              FACTORY FUNCTION                              */
/* ************************************************************************** */

// biome-ignore lint/complexity/noExcessiveLinesPerFunction:.
export async function createLogipaxClient() {
  const { data, status, statusText } = await axios({
    method: "GET",
    url: "https://api.logipax.fr/token",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    data: new URLSearchParams(AUTH_DATA),
  });

  if (status !== 200) {
    throw new Error(statusText);
  }

  const { access_token, id_client_utilisateur } = data;
  const baseURL = "https://api.logipax.fr";

  return {
    /* ********************************************************************** */

    /**
     * @description
     * @returns
     */
    async get_client(): Promise<LogipaxResult> {
      return axios({
        method: "POST",
        baseURL,
        url: `/api/Client/${id_client_utilisateur}`,
        headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/x-www-form-urlencoded" },
        data: new URLSearchParams(Object.entries(AUTH_DATA).filter(([key]) => key.startsWith("base"))),
      }).then(({ data, status, statusText }) =>
        status === 200 ? { data, error: null } : { data: null, error: new Error(statusText) },
      );
    },

    /* ********************************************************************** */

    /**
     * @description
     * @returns
     */
    async get_produit(): Promise<LogipaxResult> {
      return axios({
        method: "POST",
        baseURL,
        url: `/api/Produit`,
        headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/x-www-form-urlencoded" },
        params: new URLSearchParams([["id_client_utilisateur", id_client_utilisateur]]),
        data: new URLSearchParams(Object.entries(AUTH_DATA).filter(([key]) => key.startsWith("base"))),
      }).then(({ data, status, statusText }) =>
        status === 200 ? { data, error: null } : { data: null, error: new Error(statusText) },
      );
    },

    /* ********************************************************************** */

    async get_courses(start: string, end: string): Promise<LogipaxResult> {
      const schema = z.string().refine((str) => str);

      const { data: startData, error: startError, success: startSuccess } = schema.safeParse(start);
      const { data: endData, error: endError, success: endSuccess } = schema.safeParse(end);

      if (!(startSuccess && endSuccess)) {
        console.error(z.prettifyError((startSuccess ? startError : endError) as z.ZodError));
        return { data: null, error: new Error("Invalid date format") };
      }

      return axios({
        method: "POST",
        baseURL,
        url: "/api/course/list",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        params: new URLSearchParams([
          ["id_client_utilisateur", id_client_utilisateur],
          ["debut", start],
          ["fin", end],
        ]),
        data: new URLSearchParams(Object.entries(AUTH_DATA).filter(([key]) => key.startsWith("base"))),
      }).then(({ data, status, statusText }) =>
        status === 200 ? { data, error: null } : { data: null, error: new Error(statusText) },
      );
    },

    // 🚧 Must define data type to avoid mistakes
    async insert_course(data: any): Promise<LogipaxResult> {
      return axios({
        method: "PUT",
        baseURL,
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
        url: "/api/course/insert",
        data: { server: AUTH_DATA, course: { ...data, id_client_utilisateur } },
      }).then(({ data, status, statusText }) =>
        status === 200 ? { data, error: null } : { data: null, error: new Error(statusText) },
      );
    },

    // 🚧 Must define data type to avoid mistakes
    async get_rate(data: any): Promise<LogipaxResult> {
      return axios({
        method: "PUT",
        baseURL,
        url: `/api/course/get_rate`,
        headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
        data: { server: AUTH_DATA, course: { ...data, id_client_utilisateur } },
      }).then(({ data, status, statusText }) =>
        status === 200 ? { data, error: null } : { data: null, error: new Error(statusText) },
      );
    },

    /* ********************************************************************** */

    async get_typevh(): Promise<LogipaxResult> {
      return axios({
        method: "POST",
        baseURL,
        url: "/api/TypeVh",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        params: new URLSearchParams([["id_client_utilisateur", id_client_utilisateur]]),
        data: new URLSearchParams(Object.entries(AUTH_DATA).filter(([key]) => key.startsWith("base"))),
      }).then(({ data, status, statusText }) =>
        status === 200 ? { data, error: null } : { data: null, error: new Error(statusText) },
      );
    },
  };
}
