import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ChatMessage } from "../backend.d";
import { useActor } from "./useActor";

export function useGetChatHistory(sessionId: bigint) {
  const { actor, isFetching } = useActor();
  return useQuery<ChatMessage[]>({
    queryKey: ["chatHistory", sessionId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getChatHistory(sessionId);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3000,
  });
}

export function useSendMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      sessionId,
      message,
    }: { sessionId: bigint; message: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.sendMessage(sessionId, message);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["chatHistory", variables.sessionId.toString()],
      });
    },
  });
}

export function useSubmitDemoRequest() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      company,
      message,
    }: {
      name: string;
      email: string;
      company: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitDemoRequest(name, email, company, message);
    },
  });
}
