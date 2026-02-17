import axios, { AxiosError } from "axios";
import z from "zod";

import { CourseModelInsert } from "@/lib/logipax/CourseModelInsert";
import { GetRateModel } from "@/lib/logipax/GetRateModel";
import { ProduitModel } from "@/lib/logipax/ProduitModel";
import { ServerModel } from "@/lib/logipax/ServerModel";
import { TypeVhModel } from "@/lib/logipax/TypeVhModel";
import { Failure, Success } from "./functions/result";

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

const MergedModelInsert = z.object({ server: ServerModel, course: CourseModelInsert });

/* ************************************************************************** */
/*                              FACTORY FUNCTION                              */
/* ************************************************************************** */

export async function createLogipaxClient() {
  const baseURL = "https://api.logipax.fr";

  const { data } = await axios({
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
    async get_produit(): Promise<ProduitModel[]> {
      const { success, data, error } = ServerModel.safeParse(AUTH_DATA);

      if (!success) {
        console.error(z.prettifyError(error));
        return [];
      }

      return axios({
        method: "POST",
        baseURL,
        url: `/api/Produit`,
        headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/x-www-form-urlencoded" },
        params: new URLSearchParams([["id_client_utilisateur", id_client_utilisateur]]),
        data: new URLSearchParams(data),
      })
        .then(({ data }) => z.array(ProduitModel).parse(data))
        .catch((error: unknown) => {
          if (error instanceof AxiosError) console.error(error);
          else if (error instanceof z.ZodError) console.error(z.prettifyError(error));
          else console.error(error);
          return [];
        });
    },

    /* ********************************************************************** */

    /**
     * @description
     * @returns
     */
    async insert_course(data: CourseModelInsert) {
      const {
        data: payload,
        error,
        success,
      } = MergedModelInsert.safeParse({ server: AUTH_DATA, course: { ...data, id_client_utilisateur } });

      if (!success) {
        console.error(z.prettifyError(error));
        return Failure(new Error(z.prettifyError(error)));
      }

      return axios({
        method: "PUT",
        baseURL,
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
        url: "/api/course/insert",
        data: {
          server: payload.server,
          course: {
            ...payload.course,
            commentaire: "Désolé du dérangement, l'option pour supprimer les courses ne fonctionne pas de mon côté",
          },
        },
      }).then(({ data, status, statusText }) => (status === 200 ? Success(data) : Failure(new Error(statusText))));
    },

    /* ********************************************************************** */

    /**
     * @description
     * @returns
     */
    async get_rate(data: GetRateModel): Promise<number> {
      const {
        data: payload,
        error,
        success,
      } = MergedModelInsert.extend({ course: GetRateModel }).safeParse({
        server: AUTH_DATA,
        course: { ...data, id_client_utilisateur },
      });

      if (!success) {
        console.error(z.prettifyError(error));
        return 0;
      }

      return axios({
        method: "PUT",
        baseURL,
        url: `/api/course/get_rate`,
        headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
        data: { server: payload.server, course: payload.course },
      })
        .then(({ data }) => z.number().parse(data))
        .catch((error) => {
          if (error instanceof AxiosError) console.error(error);
          else if (error instanceof z.ZodError) console.error(z.prettifyError(error));
          else console.error(error);
          return 0;
        });
    },

    /* ********************************************************************** */

    /**
     * @description
     * @returns
     * @deprecated No longer needed since Logipax database rework
     */
    async get_typevh(): Promise<TypeVhModel[]> {
      const { data, error, success } = ServerModel.safeParse(AUTH_DATA);

      if (!success) {
        console.error(z.prettifyError(error));
        return [];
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
      })
        .then(({ data }) => z.array(TypeVhModel).parse(data))
        .catch((error: unknown) => {
          if (error instanceof AxiosError) console.error(error);
          else if (error instanceof z.ZodError) console.error(z.prettifyError(error));
          else console.error(error);
          return [];
        });
    },
  };
}
