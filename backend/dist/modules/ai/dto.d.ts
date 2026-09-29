export declare const AI_SCENES: readonly ["chat_test", "search_health_check", "policy_parse", "policy_collect_official_search", "policy_collect_search", "policy_file_draft_parse", "policy_project_generate", "enterprise_check", "project_match", "material_check", "review_assist", "gaoxin_score_explain"];
export type AiScene = (typeof AI_SCENES)[number];
export declare class CreateAiTaskDto {
    scene: AiScene;
    bizType: string;
    bizId: string;
}
export declare class UpdateAiResultStatusDto {
    remark?: string;
}
export declare class AiChatMessageDto {
    role: 'assistant' | 'system' | 'user';
    content: string;
}
export declare class CreateAiChatTestDto {
    message?: string;
    messages?: AiChatMessageDto[];
    model?: string;
}
