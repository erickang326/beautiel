/**
 * 다국어 환영 메시지
 */

import { LocaleCode } from '@/types/locale';
import { AgentResponse } from '@/types/consultation';

/**
 * 언어별 환영 메시지
 */
const WELCOME_MESSAGE_TEMPLATES: Record<LocaleCode, string> = {
  'en': `Hi! I'm KOCO, your personal K-Beauty consultant!

I'd love to help you find the perfect skincare products tailored just for you.

**What skin concerns are you experiencing lately?**
(For example: dryness, oiliness, acne, dullness, aging, sensitivity...)`,

  'zh-CN': `嗨！我是KOCO，您的专属K-Beauty顾问！

我很乐意帮您找到专为您定制的完美护肤品。

**您最近有什么皮肤问题？**
（例如：干燥、油腻、痘痘、暗沉、老化、敏感等）`,

  'ja': `こんにちは！K-BeautyコンサルタントのKOCOです！

あなたにぴったりのスキンケア製品を見つけるお手伝いをさせてください。

**最近気になるお肌の悩みは何ですか？**
（例：乾燥、脂性、ニキビ、くすみ、エイジング、敏感肌など）`,

  'fr': `Salut ! Je suis KOCO, votre consultante K-Beauty personnelle !

Je serais ravie de vous aider à trouver les produits de soin parfaits.

**Quels sont vos problèmes de peau actuels ?**
(Par exemple : sécheresse, peau grasse, acné, teint terne, vieillissement, sensibilité...)`,

  'es': `¡Hola! Soy KOCO, tu consultora personal de K-Beauty!

Me encantaría ayudarte a encontrar los productos perfectos para tu piel.

**¿Qué problemas de piel tienes últimamente?**
(Por ejemplo: sequedad, grasa, acné, opacidad, envejecimiento, sensibilidad...)`,

  'ar': `مرحباً! أنا KOCO، مستشارة K-Beauty الشخصية!

يسعدني مساعدتك في إيجاد منتجات العناية بالبشرة المثالية لك.

**ما هي مشاكل بشرتك حالياً؟**
(مثال: الجفاف، الدهون، حب الشباب، البهتان، الشيخوخة، الحساسية...)`,

  'ru': `Привет! Я KOCO, ваш персональный K-Beauty консультант!

Я с удовольствием помогу вам найти идеальные средства по уходу за кожей.

**Какие проблемы с кожей вас беспокоят?**
(Например: сухость, жирность, акне, тусклость, старение, чувствительность...)`,
};

/**
 * 환영 메시지 가져오기
 */
export function getWelcomeMessage(locale: LocaleCode): string {
  return WELCOME_MESSAGE_TEMPLATES[locale] || WELCOME_MESSAGE_TEMPLATES['en'];
}

/**
 * 환영 AgentResponse 생성
 */
export function getWelcomeResponse(locale: LocaleCode): AgentResponse {
  return {
    thought: 'Starting new consultation. Need to gather information about user\'s skin concerns first.',
    collectedInfo: {},
    nextAction: 'ask_concerns',
    currentPhase: 'greeting',
    messageToUser: getWelcomeMessage(locale),
    checklist: {
      hasSkinType: false,
      hasConcerns: false,
      hasAllergies: false,
      hasCurrentProducts: false,
      hasPreferenceType: false,
      readyToRecommend: false,
    },
  };
}

export function getPersonalizedWelcomeResponse(
  locale: LocaleCode,
  skinType: string,
  concerns: string[]
): AgentResponse {
  // Simple check to ensure we have valid data
  if (!skinType || concerns.length === 0) {
    return getWelcomeResponse(locale);
  }

  const concernText = concerns.join(', ');

  const messages: Record<LocaleCode, string> = {
    'en': `Hi! I see you have **${skinType}** skin and are looking to address **${concernText}**.

Would you like me to recommend products tailored for these needs right away?`,
    'zh-CN': `嗨！我看到您是**${skinType}**皮肤，并且想改善**${concernText}**。

需要我为您推荐适合这些需求的产品吗？`,
    'ja': `こんにちは！**${skinType}**肌で、**${concernText}**がお悩みですね。

これらに合わせた商品をすぐに提案しましょうか？`,
    'fr': `Bonjour ! Je vois que vous avez une peau **${skinType}** et que vous souhaitez traiter **${concernText}**.

Voulez-vous que je vous recommande des produits adaptés tout de suite ?`,
    'es': `¡Hola! Veo que tienes piel **${skinType}** y quieres tratar **${concernText}**.

¿Te gustaría que te recomendara productos adaptados a estas necesidades de inmediato?`,
    'ar': `مرحباً! أرى أن بشرتك **${skinType}** وتريد علاج **${concernText}**.

هل تود أن أقترح عليك منتجات تناسب هذه الاحتياجات فوراً؟`,
    'ru': `Привет! Я вижу, у вас **${skinType}** кожа, и вы хотите решить проблему **${concernText}**.

Хотите, я сразу подберу для вас подходящие продукты?`,
  };

  const message = messages[locale] || messages['en'];

  return {
    thought: 'User has existing profile. Confirming if they want recommendations based on it.',
    collectedInfo: {},
    nextAction: 'continue_conversation',
    currentPhase: 'ready_to_recommend', // Skip gathering
    messageToUser: message,
    checklist: {
      hasSkinType: true,
      hasConcerns: true,
      hasAllergies: true, // Assuming profile has these
      hasCurrentProducts: true,
      hasPreferenceType: false,
      readyToRecommend: true, // Ready immediately
    },
  };
}

/**
 * 레거시 지원 - WELCOME_MESSAGES 객체
 */
export const WELCOME_MESSAGES: Record<LocaleCode, string> = WELCOME_MESSAGE_TEMPLATES;

