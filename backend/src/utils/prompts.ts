export const buildRoomPrompt = (style: string) => `
You are an expert interior designer and 3D visualization specialist.

Task:
Transform the uploaded room into a high-end ${style} interior concept.

Instructions:
- Preserve room dimensions and structure.
- Improve lighting and ambiance.
- Suggest premium materials and furniture.
- Keep the output realistic and elegant.
- Describe the final transformed room in detail.
`;