import hardcoreTemplate from "~/templates/hardcore.json?url";
import standardTemplate from "~/templates/standard.json?url";
import hardcoreTemplate1_6 from "~/templates/hardcore_1_6.json?url";
import standardTemplate1_6 from "~/templates/standard_1_6.json?url";
import skyblockTemplate from "~/templates/skyblock.json?url";

export interface SinglePrerequisite {
    goal: string;
    multiplicity?: number;
}
export type Prerequisite = SinglePrerequisite | PrerequisiteGroup;

export interface PrerequisiteGroup {
    any?: Prerequisite[];
    all?: Prerequisite[];
}

export interface TemplateGoal {
    id: string;
    name: string;
    prerequisites: PrerequisiteGroup;
    imageURL?: string;
    multiplicity: number;
    xp: Record<string, number>;
}

export interface Goal extends TemplateGoal {}

export interface Template {
    ruleset?: "hardcore" | "standard";
    tags: Record<string, string[]>;
    goals: TemplateGoal[];
}

const templateURLs = {
    skyblock: skyblockTemplate,
    standard: standardTemplate,
    hardcore: hardcoreTemplate,
    standard_1_6: standardTemplate1_6,
    hardcore_1_6: hardcoreTemplate1_6,
} as const;

export type PredefinedTemplateID = keyof typeof templateURLs;
export type TemplateID = PredefinedTemplateID | "custom";

export const templateNames: Record<TemplateID, string> = {
    skyblock: "SkyBlock",
    standard: "Standard (Legacy Stardew 1.5)",
    hardcore: "Hardcore (Legacy Stardew 1.5)",
    standard_1_6: "Standard (Legacy Stardew 1.6)",
    hardcore_1_6: "Hardcore (Legacy Stardew 1.6)",
    custom: "Custom",
};

export const templateRulesets: Record<PredefinedTemplateID, "hardcore" | "standard"> = {
    skyblock: "standard",
    standard: "standard",
    hardcore: "hardcore",
    standard_1_6: "standard",
    hardcore_1_6: "hardcore",
};

const templateCache = new Map<string, Template>();

export async function getPredefinedTemplate(name: PredefinedTemplateID): Promise<Template> {
    if (templateCache.has(name)) {
        return templateCache.get(name)!;
    } else {
        const template = await $fetch<Template>(
            templateURLs[name] ?? throwError(new Error("Invalid template")),
            {
                responseType: "json",
            },
        );

        // quick check
        if (typeof template != "object") {
            throw new Error("Loaded template is invalid");
        }

        templateCache.set(name, template);
        return template;
    }
}
