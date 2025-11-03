import { BookOpen, Code, Cpu, Database, Home, Settings, User } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronRight, Check } from "lucide-react";
import { useState } from "react";

const modules = [
  {
    id: "module-1",
    title: "Fundamentals",
    icon: BookOpen,
    lessons: [
      { id: 1, title: "Variables & Types", completed: true },
      { id: 2, title: "Control Flow", completed: true },
      { id: 3, title: "Functions", completed: true },
      { id: 4, title: "Input/Output", completed: false },
      { id: 5, title: "Debugging Basics", completed: false },
    ],
  },
  {
    id: "module-2",
    title: "Intermediate & OOP",
    icon: Code,
    lessons: [
      { id: 21, title: "OOP Principles", completed: false },
      { id: 22, title: "Classes & Inheritance", completed: false },
      { id: 23, title: "Encapsulation", completed: false },
    ],
  },
  {
    id: "module-3",
    title: "Data Structures",
    icon: Database,
    lessons: [
      { id: 31, title: "Stacks & Queues", completed: false },
      { id: 32, title: "Linked Lists", completed: false },
      { id: 33, title: "Hash Maps", completed: false },
    ],
  },
  {
    id: "module-4",
    title: "Computer Architecture",
    icon: Cpu,
    lessons: [
      { id: 41, title: "CPU Basics", completed: false },
      { id: 42, title: "Memory Hierarchy", completed: false },
    ],
  },
];

export function AppSidebar() {
  const [openModules, setOpenModules] = useState<string[]>(["module-1"]);
  const [activeLesson, setActiveLesson] = useState(1);

  const toggleModule = (moduleId: string) => {
    setOpenModules((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  return (
    <Sidebar data-testid="sidebar-main">
      <SidebarHeader className="border-b p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Code className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold">CodeLearn</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="/" data-testid="link-dashboard">
                  <Home className="h-4 w-4" />
                  <span>Dashboard</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        {modules.map((module) => (
          <Collapsible
            key={module.id}
            open={openModules.includes(module.id)}
            onOpenChange={() => toggleModule(module.id)}
          >
            <SidebarGroup>
              <CollapsibleTrigger asChild>
                <SidebarGroupLabel className="hover-elevate cursor-pointer">
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-2">
                      <module.icon className="h-4 w-4" />
                      <span>{module.title}</span>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${
                        openModules.includes(module.id) ? "rotate-90" : ""
                      }`}
                    />
                  </div>
                </SidebarGroupLabel>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {module.lessons.map((lesson) => (
                      <SidebarMenuItem key={lesson.id}>
                        <SidebarMenuButton
                          asChild
                          isActive={activeLesson === lesson.id}
                          onClick={() => {
                            setActiveLesson(lesson.id);
                            console.log(`Navigating to lesson ${lesson.id}`);
                          }}
                          data-testid={`link-lesson-${lesson.id}`}
                        >
                          <a href={`/lesson/${lesson.id}`}>
                            <div className="flex items-center gap-2">
                              {lesson.completed && (
                                <Check className="h-3 w-3 text-green-500" />
                              )}
                              <span className="text-sm">{lesson.title}</span>
                            </div>
                          </a>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a href="/settings" data-testid="link-settings">
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a href="/profile" data-testid="link-profile">
                <User className="h-4 w-4" />
                <span>Profile</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
