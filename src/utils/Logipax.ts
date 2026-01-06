import axios, { AxiosError } from "axios";
import z from "zod";

import { CourseModelInsert } from "@/lib/logipax/CourseModelInsert";
import { ServerModel } from "@/lib/logipax/ServerModel";

/* ************************************************************************** */
/*                              TYPE DEFINITIONS                              */
/* ************************************************************************** */

type LogipaxResult = { data: any; error: null } | { data: null; error: Error };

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

const MergedModelInsert = z.object({
  server: ServerModel,
  course: CourseModelInsert,
});

/* ************************************************************************** */
/*                              FACTORY FUNCTION                              */
/* ************************************************************************** */

export async function createLogipaxClient() {
  const baseURL = "https://api.logipax.fr";

  const { data, status, statusText } = await axios({
    method: "GET",
    baseURL,
    url: "/token",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    data: new URLSearchParams(AUTH_DATA),
  });

  const access_token = data.access_token;
  const id_client_utilisateur = data.id_client_utilisateur;

  return {
    /* ********************************************************************** */

    /**
     * @description
     * @returns
     */
    async get_produit(): Promise<LogipaxResult> {
      const { data, error, success } = ServerModel.safeParse(AUTH_DATA);

      if (!success) {
        console.error(z.prettifyError(error));
        return { data: null, error };
      }

      return axios({
        method: "POST",
        baseURL,
        url: `/api/Produit`,
        headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/x-www-form-urlencoded" },
        params: new URLSearchParams([["id_client_utilisateur", id_client_utilisateur]]),
        data: new URLSearchParams(data),
      }).then(({ data, status, statusText }) =>
        status === 200 ? { data, error: null } : { data: null, error: new Error(statusText) },
      );
    },

    /* ********************************************************************** */

    /**
     * @description
     * @returns
     */
    async insert_course(data: CourseModelInsert): Promise<LogipaxResult> {
      const { data: payload, error, success } = MergedModelInsert.safeParse({ server: AUTH_DATA, course: data });

      if (!success) {
        console.error(z.prettifyError(error));
        return { data: null, error };
      }

      return axios({
        method: "PUT",
        baseURL,
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
        url: "/api/course/insert",
        data: { server: payload.server, course: payload.course },
      }).then(({ data, status, statusText }) =>
        status === 200 ? { data, error: null } : { data: null, error: new Error(statusText) },
      );
    },

    /* ********************************************************************** */

    /**
     * @description
     * @returns
     */
    async get_rate(data: CourseModelInsert): Promise<LogipaxResult> {
      const {
        data: payload,
        error,
        success,
      } = MergedModelInsert.extend({
        // We overwrite base definition with fewer required fields
        course: CourseModelInsert.pick({
          heure_prevue: true,
          adresse_pec: true,
          adresse_dep: true,
          id_typeVh: true,
          id_produit: true,
          id_client_utilisateur: true,
        }),
      }).safeParse({
        server: AUTH_DATA,
        course: { ...data, id_client_utilisateur },
      });

      if (!success) {
        console.error(z.prettifyError(error));
        return { data: null, error };
      }

      return axios({
        method: "PUT",
        baseURL,
        url: `/api/course/get_rate`,
        headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
        data: { server: payload.server, course: payload.course },
      }).then(({ data, status, statusText }) =>
        status === 200 ? { data, error: null } : { data: null, error: new Error(statusText) },
      );
    },

    /* ********************************************************************** */

    /**
     * @description
     * @returns
     */
    async get_typevh(): Promise<LogipaxResult> {
      const { data, error, success } = ServerModel.safeParse(AUTH_DATA);

      if (!success) {
        console.error(z.prettifyError(error));
        return { data: null, error };
      }

      return axios({
        method: "POST",
        baseURL,
        url: "/api/TypeVh",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        params: new URLSearchParams([["id_client_utilisateur", id_client_utilisateur]]),
        data: new URLSearchParams(data),
      }).then(({ data, status, statusText }) =>
        status === 200 ? { data, error: null } : { data: null, error: new Error(statusText) },
      );
    },
  };
}
