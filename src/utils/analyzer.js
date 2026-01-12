/* 
  Mock AI Analysis Logic 
  In a real app, this would call an LLM API.
  Here, we use keyword detection to "understand" the invite.
*/

export function analyzeInvitation(text) {
    const lower = text.toLowerCase();

    if (lower.includes('drink') || lower.includes('party') || lower.includes('club') || lower.includes('hang out')) {
        // Social events -> usually need a vague or medical excuse to get out without offending
        return { category: 'vague', reason: 'detected social event' };
    }

    if (lower.includes('dinner') || lower.includes('lunch') || lower.includes('eat') || lower.includes('food')) {
        // Food events -> stomach issues are best
        return { category: 'medical', reason: 'detected food event' };
    }

    if (lower.includes('meeting') || lower.includes('call') || lower.includes('zoom') || lower.includes('work') || lower.includes('project')) {
        // Work events -> need a work excuse or technical issue
        return { category: 'work', reason: 'detected professional event' };
    }

    if (lower.includes('hiking') || lower.includes('walk') || lower.includes('gym') || lower.includes('run')) {
        // Physical events -> feeling unwell
        return { category: 'medical', reason: 'detected physical activity' };
    }

    // Default
    return { category: null, reason: 'unsure' };
}
