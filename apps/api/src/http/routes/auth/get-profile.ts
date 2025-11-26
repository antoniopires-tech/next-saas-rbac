import { Tokentype } from "@prisma/client";
import { compare } from "bcryptjs";
import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { prisma } from "src/lib/prisma";
import { email, object, z } from "zod";
import tr from "zod/v4/locales/tr.js";
import { BadRequestError } from "../_errors/bad-request-error";
import { auth } from "src/http/middlewares/auth";

export async function getProfile (app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().register(auth).get('/profile', {
    schema: {
      tags: ['auth'],
      summary: 'Get authenticated user profile ',
      security: [
        { bearerAuth: []}
      ],
      response: {
        200: z.object({
          user: z.object( {
            id: z.string(),
            name: z.string().nullable(),
            email: z.string().email(),
            avatarUrl: z.string().url().nullable(),
          },
          )
        },
      )
      },
    }
  },
    async (request, reply) => {
      const userId  = await request.getCurrentUserId()
      
      const user = await prisma.user.findUnique({
        select: {
          id: true,
          name: true,
          email: true,
          avatarUrl: true,
        },
        where: {
          id: userId,
        }
      })

      if (!user) {
        throw new BadRequestError('Use nor found!')
      }

      return reply.send( { user })
    },
  )

}