import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash';

/**
 * When the primary formula generation fails, this function is called to generate
 * helpful suggestions for the user.
 * @param failedPrompt The user's original, failed prompt.
 * @returns A string containing helpful advice and examples.
 */
const getSuggestionsForError = async (failedPrompt: string): Promise<string> => {
    const suggestionPrompt = `
      أنت مساعد ودود في أداة إنشاء معادلات Excel. قدم المستخدم وصفًا غامضًا أو غير صحيح لإنشاء معادلة. كان وصف المستخدم: "${failedPrompt}".

      مهمتك هي مساعدة المستخدم على تصحيح وصفه. يرجى تقديم ما يلي باللغة العربية:
      1. شرح موجز وودي لسبب صعوبة فهم الوصف (على سبيل المثال، "يبدو أن الوصف يفتقد إلى نطاق خلايا محدد" أو "الهدف غير واضح قليلاً").
      2. اقترح 2-3 طرق بديلة وأكثر وضوحًا لصياغة الطلب. قدمها كنقاط في قائمة.

      قم بالرد بالنص المفيد فقط، بدون أي مقدمات أو كتل markdown. ابدأ مباشرة بالشرح.
      تأكد من أن الاقتراحات هي أمثلة جيدة لكيفية مطالبة المستخدم بشيء ما.
    `;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: suggestionPrompt,
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error generating suggestions:", error);
        // Fallback error message if the suggestion generation also fails.
        return "تعذر إنشاء معادلة لطلبك. يرجى محاولة إعادة صياغة طلبك ليكون أكثر تحديدًا، مع ذكر الخلايا أو الأعمدة التي تريد استخدامها.";
    }
};


export const generateFormula = async (description: string): Promise<string> => {
  const prompt = `
    أنت خبير في معادلات Microsoft Excel و Google Sheets.
    مهمتك هي أخذ وصف المستخدم لما يريد تحقيقه وتحويله إلى معادلة واحدة صحيحة.

    - قم بالرد بالمعادلة فقط.
    - يجب أن تبدأ المعادلة بعلامة يساوي (=).
    - لا تقدم أي شرح أو سياق أو نص محيط مثل كتل التعليمات البرمجية markdown.
    - إذا لم تتمكن من تحديد معادلة من الوصف، قم بالرد بالنص الدقيق: "خطأ: تعذر إنشاء معادلة لطلبك."

    وصف المستخدم:
    "${description}"
    `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    
    let formula = response.text.trim();

    // If the model indicates it cannot create a formula, get helpful suggestions.
    if (formula.startsWith('خطأ:')) {
        const suggestionMessage = await getSuggestionsForError(description);
        throw new Error(suggestionMessage);
    }
    
    // If the formula is returned without the leading '=', prepend it.
    if (!formula.startsWith('=')) {
        formula = '=' + formula;
    }

    // A final sanity check to ensure we're not returning just "=".
    if (formula.length < 2) {
        throw new Error("الاستجابة التي تم إنشاؤها ليست معادلة صالحة.");
    }

    return formula;
  } catch (error) {
    console.error("Error in generateFormula:", error);
    if (error instanceof Error) {
        // Re-throw the error (which might be the suggestion message) to be handled by the UI.
        throw error;
    }
    throw new Error("حدث خطأ غير معروف أثناء إنشاء المعادلة.");
  }
};