
export type Testimonial = {
    id: string,
    name: string,
    title: string,
    country: string,
    countryCode: string,
    textEn?: string,
    textAr?: string,
}


const allTestimonials : Testimonial[] = [
    // Highest Id: 11
    {
        id: "1",
        name: "Al Salt Al Bahri",
        title: "Thrive AI",
        country: "Oman",
        countryCode: "om",
        textAr: "محترف وسلس في التعامل. يتجاوب بشكل ممتاز مع التغييرات ويحول الأفكار إلى واقع. ممتاز جدا!",
    },
    {
        id: "2",
        name: "Philip Allan",
        title: "An Upwork client",
        country: "Canada",
        countryCode: "ca",
        textEn: "Very competent and patient, did exactly what we needed, prompt and high quality work. Would be delighted to work together again.",
    },
    {
        id: "3",
        name: "Abdalaziz Al-Anzi",
        title: "Triple Clean",
        country: "Saudi Arabia",
        countryCode: "sa",
        textAr: "فنان ما شاء الله",
    },
    {
        id: "9",
        name: "Dr. Fairoz Muhammed",
        title: "Schilddrüsenmedizin",
        country: "Austria",
        countryCode: "at",
        textAr: "لديه صبر ويستمع أكثر مما يتكلم ولا يكثر بالوعود ويحول هذا كله إلى إنجاز ولا يمل من كثرة التعديل ..حتى بعد تسليم العمل ..تعامل بأخلاق عالية. بارك الله فيه."
    },
    {
        id: "4",
        name: "Ammar Abdallatif",
        title: "Al-Assema Compressors",
        country: "Egypt",
        countryCode: "eg",
        textAr: "خمس نجوم في التعامل والجودة والتسليم في الموعد والاحترافية",
    },
    {
        id: "10",
        name: "Dr. Muhammad Yacob",
        title: "NeuroCure",
        country: "Austria",
        countryCode: "at",
        textAr: "ممتاز من كل النواحي",
    },
    {
        id: "5",
        name: "Mohmed Abdalfttah",
        title: "Abdalfttah Academy",
        country: "Spain",
        countryCode: "es",
        textEn: "An amazing professional — incredibly flexible, approachable, and always delivers exactly what you ask for. He go above and beyond to understand your needs and provide valuable, tailored solutions. The quality of service is outstanding, and the pricing reflects great value. Highly recommended!"
    },
    {
        id: "6",
        name: "Islam Mahrous",
        title: "ICSF",
        country: "Egypt",
        countryCode: "eg",
        textEn: "Perfect!"
    },
    {
        id: "7",
        name: "Faris Alshehri",
        title: "Sahl Cars",
        country: "Saudi Arabia",
        countryCode: "sa",
        textAr: "شهادة لله هذا شخص يخاف الله في عمله وتعامله تعامل بكل أخلاق و ذمة اتشرفت بالأخ معتصم و هذا مو آخر تعامل"
    },
    {
        id: "8",
        name: "Abdullah Rashad",
        title: "Al Mahdy",
        country: "Egypt",
        countryCode: "eg",
        textAr: "ممتاز"
    },
    {
        id: "11",
        name: "Mostafa Kamel",
        title: "Layer X Creations - CEO",
        country: "Egypt",
        countryCode: "eg",
        textAr: "شخص محترف رائع — يتمتع بمرونة كبيرة، وسهل التعامل، ويقدّم دائمًا ما تطلبه بدقة. يبذل جهدًا إضافيًا لفهم احتياجاتك وتقديم حلول قيّمة ومخصصة. جودة الخدمة ممتازة، والأسعار تعكس قيمة رائعة. أوصي به بشدة!"

    }

]

export default allTestimonials;