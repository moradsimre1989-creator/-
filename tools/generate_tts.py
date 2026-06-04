# generate_tts.py
# توليد ملفات MP3 من السكربتات العربية باستخدام gTTS
# متطلبات: pip install gTTS

from gtts import gTTS
import os

voices = {
    'welcome_first': 'مرحباً! أنا تلّون، حرباء العالم. هل أنت مستعد لاستكشاف الطبيعة؟',
    'welcome_start': 'هيا نبدأ مغامرتنا! المس البطاقة التي تريدها.',
    'welcome_name': 'مرحباً يا {name}، سررت برؤيتك اليوم!',
    'main_explain_1': 'هذه الصفحة هي مركزك. هنا تجد الألعاب، الحيوانات، والنباتات.',
    'main_explain_2': 'أنقر أي بطاقة لتعرف المزيد',

    'steam_snt': 'أريد أن أريك كيف تحتاج الحيوانات للماء والهواء والطعام والمأوى.',
    'steam_ea': 'هل تستطيع أن تصنع مأوى للحيوان من مواد من المنزل؟ صوِّر مشروعك وارفعه هنا.',
    'steam_m': 'هيا نعدّ أرجُل الحيوانات معًا! كم عدد الأرجل في الصورة؟',

    'atlas_open': 'هذه بطاقة الحيوان. انقر زر الصوت لتستمع لصوته، وزر المعلومة السريعة لتسمع حقيقة عنه.',
    'chameleon_fact': 'أنا الحرباء. أستطيع تغيير لوني لأختبئ من الأعداء.',
    'chameleon_extra': 'الحرباء تحرك لسانها لتصيد الحشرات.',

    'plant_journey': 'اسقِ البذرة بالمسّ لتراها تكبر!',
    'plant_parts': 'اسحب الورقة إلى مكانها، جيد جدًا! هذا هو الساق.',
    'plant_local': 'هذا الزيتون، شجرة معروفة في بلادنا.',

    'game_whoami': 'استمع للصوت... واختر الصورة الصحيحة.',
    'game_classify': 'اسحب الحيوان إلى بيئته. هل هو بحر أم صحراء؟',
    'game_camouflage': 'ابحث عن الحيوان المخفي واضغط عليه بسرعة!',

    'reward': 'عمل رائع! لقد حصلت على وسام عالم الطبيعة المبتدئ.',
    'keep_going': 'تابع هكذا لتحصل على مزيد من الأوسمة.',

    'teacher_notify': 'هناك مشروع جديد من {student_name}. هل تودين عرضه في الحصة؟',

    'error_try_again': 'حاول مرة أخرى.'
}

out_dir = os.path.join(os.path.dirname(__file__), '..', 'design', 'audio')
os.makedirs(out_dir, exist_ok=True)

for name, text in voices.items():
    # Replace placeholders with generic text where necessary
    safe_text = text.replace('{name}', 'صديقي').replace('{student_name}', 'الطالب')
    tts = gTTS(safe_text, lang='ar')
    out_path = os.path.join(out_dir, f"{name}.mp3")
    tts.save(out_path)
    print('Saved', out_path)

print('All files generated in', out_dir)
