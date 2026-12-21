/**
 * Visible <h1> overrides for blog posts whose H1 was an exact duplicate of the
 * page <title> (Semrush "H1 duplicates title", 23 posts on oceancoastrecovery.com).
 *
 * Only the on-page heading changes. The <title>, og/twitter titles, meta
 * description, URL and JSON-LD `headline`/`name` keep using `post.title` — the
 * blog page renders `h1Overrides[slug] ?? post.title` in the hero only.
 *
 * Rules for an entry: keeps the post's main keyword and meaning, no new claims,
 * not an exact match of the title, 70 characters or fewer, no brand name.
 */
export const h1Overrides: Record<string, string> = {
  "addiction-and-dependence": "Addiction vs. Dependence: Understanding the Difference",
  "addiction-treatment-resources-for-professionals": "A Professional's Guide to Addiction Treatment Resources",
  "aftercare-programs-in-huntington-beach-ca": "Finding Aftercare Programs in Huntington Beach, CA",
  "benzo-withdrawal-timeline": "What to Expect During Benzo Detox: The Withdrawal Timeline",
  "difference-between-dependence-and-addiction": "Dependence vs. Addiction: Key Differences Explained",
  "dual-diagnosis-treatment-california": "Dual Diagnosis Care and Co-Occurring Disorders Explained",
  "dual-diagnosis-treatment-centers-in-orange-county": "Finding a Dual Diagnosis Treatment Center in Orange County",
  "effects-of-living-with-an-alcoholic-spouse": "Living With an Alcoholic Spouse: How It Affects You",
  "forgiveness-in-recovery": "Forgiveness in Recovery: Why It Can Be Your Strongest Ally",
  "healthy-boundaries-nurturing-relationships-in-recovery": "Nurturing Relationships in Recovery With Healthy Boundaries",
  "heroin-addiction-treatment-in-huntington-beach-ca": "Finding Heroin Addiction Treatment in Huntington Beach, CA",
  "how-is-family-therapy-used": "The Role of Family Therapy in Addiction Treatment",
  "impact-of-substance-abuse-on-academic-performance": "How Substance Abuse Impacts Academic Performance",
  "inpatient-addiction-treatment-centers": "The Benefits of Choosing an Inpatient Addiction Treatment Center",
  "residential-drug-treatment-in-los-angeles": "Residential Drug Treatment in Los Angeles: Key Benefits",
  "seek-help-for-addiction-and-anxiety-disorder-today": "Getting Help for Addiction and Anxiety Disorder",
  "signs-of-a-prescription-drug-addiction": "Prescription Drug Addiction: Signs to Watch For",
  "the-signs-of-an-alcoholic-spouse-to-be-aware-of": "Signs of an Alcoholic Spouse: What to Watch For",
  "what-to-do-if-you-have-a-prescritpion-pill-addiction": "What to Do About a Prescription Pill Addiction",
  "what-to-look-for-in-an-addiction-treatment-program": "Choosing an Addiction Treatment Program: What to Look For",
  "why-alcohol-withdrawal-can-be-dangerous": "Alcohol Withdrawal: Why It Can Be More Serious Than Expected",
  "why-detox-is-first-step": "Why Addiction Recovery Starts With Detox",
  "why-meth-withdrawal-feels-so-intense": "Meth Withdrawal: Why It Feels So Emotionally Intense",
};
