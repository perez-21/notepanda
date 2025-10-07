import { Plus, GripVertical, EllipsisVertical } from "lucide-react";
import Link from "next/link";
import { topics, modules, users } from "@/app/shared/mock";
import { User, Topic, Module } from "@/app/shared/types";
import clsx from "clsx";

export default async function Page(props: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{
    tab?: "members" | "settings" | undefined;
  }>;
}) {
  const { id } = await props.params;
  const searchParams = await props.searchParams;
  const tab = searchParams?.tab || null;

  const topicId = id;
  const topic = topics.find((topic) => topic.id === topicId);
  const members: Set<User> = new Set();

  if (!topic) {
    return "";
  }

  const topicModules = modules.filter((module) => module.topic === topicId);

  topicModules.forEach((module) => {
    module.contributors.forEach((userId) => {
      const user = users.find((user) => user.id === userId);
      if (user) {
        members.add(user);
      }
    });
  }, []);
  return (
    <>
      <main className="flex-1">
        <div className="p-6 md:p-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <nav className="text-sm font-medium text-slate-500 dark:text-slate-400">
                <a className="hover:text-primary" href="#">
                  Hubs
                </a>
                <span className="mx-2">/</span>
                <span className="text-slate-800 dark:text-slate-200">
                  {topic.title}
                </span>
              </nav>
            </div>
            <header className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                {topic.title}
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                {topic.description}
              </p>
            </header>
            <div className="border-b border-slate-200 dark:border-slate-800 mb-8">
              <nav className="flex gap-4 -mb-px">
                {/* <Link
                  className="px-3 py-2 text-sm font-semibold border-b-2 border-transparent text-slate-500 dark:text-slate-400 hover:text-primary"
                  href=""
                >
                  Overview
                </Link> */}
                <Link
                  className={clsx(
                    "px-3 py-2 text-sm font-semibold border-b-2 ",
                    { "border-primary text-primary": tab ? false : true },
                    {
                      "border-transparent text-slate-500 dark:text-slate-400 hover:text-primary":
                        tab ? true : false,
                    }
                  )}
                  href={`/topics/${topicId}`}
                >
                  Modules
                </Link>
                <Link
                  className={clsx(
                    "px-3 py-2 text-sm font-semibold border-b-2 ",
                    { "border-primary text-primary": tab === "members" ? true : false },
                    {
                      "border-transparent text-slate-500 dark:text-slate-400 hover:text-primary":
                        tab === "members" ? false : true,
                    }
                  )}
                  href={`/topics/${topicId}?tab=members`}
                >
                  Members
                </Link>
                <Link
                  className={clsx(
                    "px-3 py-2 text-sm font-semibold border-b-2 ",
                    { "border-primary text-primary": tab === "settings" ? true : false },
                    {
                      "border-transparent text-slate-500 dark:text-slate-400 hover:text-primary":
                        tab === "settings" ? false : true,
                    }
                  )}
                  href={`/topics/${topicId}?tab=settings`}
                >
                  Settings
                </Link>
              </nav>
            </div>

            {!tab ? (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Modules
                  </h2>
                  <button className="flex items-center gap-2 h-10 px-4 bg-primary text-white text-sm font-bold rounded-lg hover:opacity-90 transition-opacity">
                    <Plus />
                    <span>Add Module</span>
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  {topicModules.map((module) => (
                    <div key={module.id} className="space-y-4">
                      <div className="bg-white dark:bg-background-dark/70 rounded-lg p-4 flex items-center justify-between hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4">
                          <div className="bg-primary/10 dark:bg-primary/20 text-primary w-12 h-12 rounded-lg flex items-center justify-center">
                            <GripVertical />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800 dark:text-slate-100">
                              {module.title}
                            </p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                              {module.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {/* <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800/60">
                    <span className="material-symbols-outlined text-lg text-slate-500 dark:text-slate-400">
                      visibility
                    </span>
                  </button> */}
                          <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800/60">
                            <EllipsisVertical />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 border-t border-slate-200 dark:border-slate-800 pt-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
                    Suggest a New Module
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                    Have an idea for a new module? Let the hub admin know!
                  </p>
                  <button className="h-10 px-4 bg-primary/10 dark:bg-primary/20 text-primary text-sm font-bold rounded-lg hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors">
                    Suggest Module
                  </button>
                </div>
              </>
            ) : (
              <></>
            )}

            {tab === "members" ? (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Members
                  </h2>
                </div>
                <div className="flex flex-col gap-2">
                  {[...members].map((member) => (
                    <div key={member.id} className="space-y-4">
                      <div className="bg-white dark:bg-background-dark/70 rounded-lg p-4 flex items-center justify-between hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4">
                          <div>
                            <p className="font-semibold text-slate-800 dark:text-slate-100">
                              {member.name}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <></>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
