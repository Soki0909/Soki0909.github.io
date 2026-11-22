import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import profile from '../data/profile.json';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';

const Card = ({ children }: { children: ReactNode }) => (
  <div className="rounded-lg border border-gray-200 bg-white p-4 md:p-5">
    {children}
  </div>
);

/**
 * プロフィールページ
 * 学歴、学業の数値、教職課程、資格、技術、考え方をまとめる
 */
const Profile = () => {
  const { academics, certifications, skills, teachingLicense } = profile;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <SEO
        title="プロフィール"
        description="久米蒼輝のプロフィール。学歴、学業の成績、教職課程、資格、使ってきた技術、開発の進め方をまとめている。"
        path="/profile"
        type="profile"
      />

      <header className="flex flex-col gap-5 border-b border-gray-200 pb-8 sm:flex-row sm:items-center">
        <img
          src="/assets/icons/logo.png"
          alt=""
          width={88}
          height={88}
          className="h-22 w-22 rounded-full border border-gray-200"
        />
        <div>
          <p className="font-mono text-sm text-gray-600">Profile</p>
          <h1 className="text-3xl font-bold text-gray-900">
            {profile.name}
            <span className="ml-3 align-middle font-mono text-base font-normal text-gray-600">
              {profile.nameEn}
            </span>
          </h1>
          <p className="mt-2 text-gray-800">{profile.affiliation}</p>
          <p className="text-sm text-gray-700">{profile.nextStep}</p>
          <p className="mt-1 text-sm text-gray-600">
            出身：{profile.birthPlace} / 誕生日：{profile.birthday}
          </p>
        </div>
      </header>

      <div className="mt-10 space-y-16">
        <section aria-labelledby="about">
          <SectionHeading id="about" label="About" title="自己紹介" />
          <div className="space-y-3 leading-relaxed text-gray-800">
            {profile.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <blockquote className="mt-6 rounded-lg bg-gray-900 p-5 text-white">
            <p className="text-xs font-medium text-gray-300">
              目指していること
            </p>
            <p className="mt-2 font-medium leading-relaxed">
              {profile.statement}
            </p>
          </blockquote>
        </section>

        <section aria-labelledby="education">
          <SectionHeading
            id="education"
            label="Education"
            title="学歴と進学予定"
          />
          <ol className="relative space-y-4 border-l-2 border-gray-200 pl-5">
            {profile.education.map((item) => (
              <li key={`${item.period}-${item.text}`} className="relative">
                <span
                  className="absolute -left-[1.6rem] top-2 h-3 w-3 rounded-full border-2 border-white bg-gray-400"
                  aria-hidden="true"
                />
                <p className="font-mono text-sm text-gray-600">{item.period}</p>
                <p className="text-gray-900">{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="academics">
          <SectionHeading
            id="academics"
            label="Academics"
            title="学業"
            description={academics.asOf}
          />
          <dl className="grid gap-3 sm:grid-cols-2">
            {academics.items.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-gray-200 bg-white p-4"
              >
                <dt className="text-sm text-gray-600">{item.label}</dt>
                <dd className="mt-1 text-xl font-bold text-gray-900">
                  {item.value}
                </dd>
                {'note' in item && item.note && (
                  <dd className="mt-1 text-sm text-gray-700">{item.note}</dd>
                )}
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm">
            <Link
              to="/docs/math-study"
              className="text-blue-700 underline underline-offset-4 hover:text-blue-900"
            >
              数学の履修と学びについて詳しく見る
            </Link>
          </p>
        </section>

        <section aria-labelledby="license">
          <SectionHeading
            id="license"
            label="Teaching License"
            title="教員免許（取得予定）"
            description="教職課程を履修中で、次の4種類の免許を取得する予定。現時点では取得していない。"
          />
          <Card>
            <ul className="list-disc space-y-1 pl-5 text-gray-800 marker:text-gray-400">
              {teachingLicense.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
          <p className="mt-3 text-sm">
            <Link
              to="/docs/teacher-education"
              className="text-blue-700 underline underline-offset-4 hover:text-blue-900"
            >
              教職課程と教育実習について詳しく見る
            </Link>
          </p>
        </section>

        <section aria-labelledby="certifications">
          <SectionHeading
            id="certifications"
            label="Certifications"
            title="資格・検定"
            description={certifications.note}
          />
          <Card>
            <ul className="divide-y divide-gray-100">
              {certifications.items.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 py-2"
                >
                  <span className="text-gray-900">{item.name}</span>
                  <span className="text-sm text-gray-600">{item.when}</span>
                </li>
              ))}
            </ul>
          </Card>
          <p className="mt-3 text-sm text-gray-700">{certifications.extra}</p>
        </section>

        <section aria-labelledby="skills">
          <SectionHeading
            id="skills"
            label="Skills"
            title="使ってきた技術"
            description={skills.note}
          />
          <dl className="space-y-4">
            {skills.groups.map((group) => (
              <div
                key={group.label}
                className="grid gap-2 sm:grid-cols-[10rem_1fr]"
              >
                <dt className="text-sm font-medium text-gray-700">
                  {group.label}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-gray-100 px-2.5 py-0.5 text-sm text-gray-800"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="approach">
          <SectionHeading id="approach" label="Approach" title="開発の進め方" />
          <ol className="grid gap-3 sm:grid-cols-2">
            {profile.approach.map((item, index) => (
              <li key={item.title}>
                <Card>
                  <p className="font-semibold text-gray-900">
                    <span className="mr-2 font-mono text-gray-500">
                      {index + 1}.
                    </span>
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">
                    {item.body}
                  </p>
                </Card>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="values">
          <SectionHeading
            id="values"
            label="Values"
            title="大事にしていること"
          />
          <div className="space-y-3">
            {profile.values.map((item) => (
              <Card key={item.title}>
                <p className="font-semibold text-gray-900">{item.title}</p>
                <p className="mt-1 leading-relaxed text-gray-700">
                  {item.body}
                </p>
              </Card>
            ))}
          </div>
        </section>

        <section aria-labelledby="turning-points">
          <SectionHeading
            id="turning-points"
            label="Turning Points"
            title="きっかけになった経験"
          />
          <div className="space-y-3">
            {profile.turningPoints.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border-l-4 border-amber-400 bg-amber-50/50 p-4"
              >
                <p className="font-semibold text-gray-900">{item.title}</p>
                <p className="mt-1 leading-relaxed text-gray-700">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Profile;
