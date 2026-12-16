"use client";

import { useState, useEffect, useTransition } from "react";
import { Menu, Globe } from "lucide-react";
import { useLocalePathname, useLocaleRouter } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/components/ui";
import { useCredits, useCreditsStore } from "@/stores/credits-store";
import { headerModels, headerTools } from "@/config/navigation";
import { Gem, ImagePlay, Sparkles, Type, Video } from "lucide-react";
import { LocaleLink } from "@/i18n/navigation";
import { NanoVideoLogo } from "@/components/nanovideo-logo";
import type { User } from "@/lib/auth/client";
import { useSigninModal } from "@/hooks/use-signin-modal";
import { authClient } from "@/lib/auth/client";
import { toast } from "sonner";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ImagePlay,
  Sparkles,
  Type,
  Video,
};

export function LandingHeader({ user }: { user?: User | null }) {
  const signInModal = useSigninModal();
  const t = useTranslations();
  const locale = useLocale();
  const pathname = useLocalePathname();
  const router = useLocaleRouter();
  const [isPending, startTransition] = useTransition();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const {
    data: session,
    isPending: isSessionPending,
    error: sessionError,
    refetch: refetchSession,
  } = authClient.useSession();

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeUser =
    user ??
    (mounted && !isSessionPending && !sessionError
      ? ((session?.user as User | undefined) ?? null)
      : null);
  const isAuthPending = !user && mounted && isSessionPending;

  useEffect(() => {
    if (!user && mounted && !isSessionPending && !sessionError && !activeUser) {
      if (useCreditsStore.getState().userId !== null) {
        useCreditsStore.getState().reset();
      }
    }
  }, [user, mounted, isSessionPending, sessionError, activeUser]);

  const handleOpenSignIn = async () => {
    if (!user && (!mounted || isSessionPending)) return;
    if (!user && sessionError) {
      refetchSession?.();
      try {
        const freshSession = await authClient.getSession();
        if (freshSession?.error) {
          toast.error("Unable to verify your sign-in status. Please try again.");
          return;
        }
        if (freshSession?.data?.user) {
          return;
        }
      } catch {
        toast.error("Unable to verify your sign-in status. Please try again.");
        return;
      }
    }
    signInModal.onOpen();
  };

  const handleSignOut = async () => {
    useCreditsStore.getState().reset();
    await authClient.signOut();
    router.push(`/${locale}`);
    router.refresh();
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Language switcher function
  const switchLocale = (newLocale: string) => {
    startTransition(() => {
      router.push(pathname, { locale: newLocale });
    });
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-muted/80 backdrop-blur-md border-b border-border/50"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center justify-between h-16">
          {/* Logo */}
          <LocaleLink
            href="/"
            className="flex items-center"
          >
            <NanoVideoLogo variant="icon-text" width={150} height={40} />
          </LocaleLink>

          {/* Center Menu - NavigationMenu for better hover */}
          <NavigationMenu
            className="[--radix-navigation-menu-viewport-width:540px]"
          >
            <NavigationMenuList>
              {/* Models Dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger>Models</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[520px] grid-cols-2 gap-1 p-2.5">
                    {headerModels.map((model) => (
                      <li key={model.id}>
                        <NavigationMenuLink asChild>
                          <LocaleLink
                            href={model.href}
                            className="flex items-center justify-between rounded-lg px-3 py-2 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="space-y-1">
                              <div className="text-sm font-medium">{model.title}</div>
                              <div className="text-xs text-muted-foreground">{model.subtitle}</div>
                            </div>
                            {"badge" in model && model.badge && (
                              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/25">
                                {model.badge}
                              </span>
                            )}
                          </LocaleLink>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Tools Dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger>{t('Header.tools')}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="w-60 p-2 space-y-0.5">
                    {headerTools.map((tool) => {
                      const Icon = iconMap[tool.icon || ""];
                      return (
                        <li key={tool.id}>
                          <NavigationMenuLink asChild>
                            <LocaleLink
                              href={tool.href}
                              className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <span className="flex items-center gap-2.5">
                                {Icon && <Icon className="h-4 w-4 text-violet-400" />}
                                <span className="text-sm">{tool.title}</span>
                              </span>
                              {"badge" in tool && tool.badge && (
                                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                                  {tool.badge}
                                </span>
                              )}
                            </LocaleLink>
                          </NavigationMenuLink>
                        </li>
                      );
                    })}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Pricing Link */}
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <LocaleLink
                    href="/pricing"
                    className={cn(
                      "group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                    )}
                  >
                    {t('Header.pricing')}
                  </LocaleLink>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline">{locale.toUpperCase()}</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="min-w-[120px] border-border/50 bg-background/95 backdrop-blur-sm shadow-xl"
              >
                <DropdownMenuItem
                  onClick={() => switchLocale("en")}
                  className="cursor-pointer hover:bg-accent"
                >
                  {locale === "zh" ? "English" : "英文"}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => switchLocale("zh")}
                  className="cursor-pointer hover:bg-accent"
                >
                  {locale === "zh" ? "中文" : "中文"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Credits Display */}
            {activeUser && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/80 backdrop-blur-sm border border-border/50">
                <Gem className="h-4 w-4 text-amber-500" />
                <CreditsDisplay userId={activeUser.id} />
              </div>
            )}

            {/* User Menu */}
            {activeUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center ring-2 ring-background/20">
                      <span className="text-sm font-medium">
                        {activeUser.name?.[0]?.toUpperCase() || activeUser.email?.[0]?.toUpperCase()}
                      </span>
                    </div>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-48 border-border/50 bg-background/95 backdrop-blur-sm shadow-xl"
                >
                  <DropdownMenuItem asChild className="cursor-pointer hover:bg-accent">
                    <LocaleLink href="/my-creations">{t('Header.myCreations')}</LocaleLink>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer hover:bg-accent">
                    <LocaleLink href="/credits">{t('Header.credits')}</LocaleLink>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer hover:bg-accent">
                    <LocaleLink href="/settings">{t('Header.settings')}</LocaleLink>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-border/50" />
                  <DropdownMenuItem
                    className="text-destructive cursor-pointer hover:bg-destructive/10"
                    onClick={handleSignOut}
                  >
                    {t('Common.logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                disabled={isAuthPending}
                onClick={handleOpenSignIn}
              >
                {t('Common.login')}
              </Button>
            )}
          </div>
        </nav>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex items-center justify-between h-16">
          {/* Logo */}
          <LocaleLink
            href="/"
            className="flex items-center"
          >
            <NanoVideoLogo variant="icon-text" width={140} height={35} />
          </LocaleLink>

          {/* Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* Credits Display */}
            {activeUser && (
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-muted border border-border">
                <Gem className="h-3 w-3 text-amber-500" />
                <span className="text-xs font-medium">
                  <CreditsDisplay userId={activeUser.id} />
                </span>
              </div>
            )}

            {/* Sheet Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>
                    <LocaleLink
                      href="/"
                      className="flex items-center"
                    >
                      <NanoVideoLogo variant="icon-text" width={140} height={35} />
                    </LocaleLink>
                  </SheetTitle>
                </SheetHeader>

                <div className="mt-8 flex flex-col gap-4">
                  <Accordion type="single" collapsible className="w-full">
                    {/* Tools */}
                    <AccordionItem value="tools" className="border-b-0">
                      <AccordionTrigger className="py-0 font-semibold hover:no-underline">
                        {t('Header.tools')}
                      </AccordionTrigger>
                      <AccordionContent className="mt-2">
                        {headerTools.map((tool) => {
                          const Icon = iconMap[tool.icon || ""];
                          return (
                            <LocaleLink
                              key={tool.id}
                              href={tool.href}
                              className="flex items-center gap-3 p-2 rounded-md hover:bg-accent transition-colors"
                            >
                              {Icon && <Icon className="h-4 w-4" />}
                              <span className="text-sm">{tool.title}</span>
                            </LocaleLink>
                          );
                        })}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  {/* Pricing */}
                  <LocaleLink
                    href="/pricing"
                    className="font-semibold p-2 hover:bg-accent rounded-md transition-colors"
                  >
                    {t('Header.pricing')}
                  </LocaleLink>

                  {/* Language */}
                  <div className="flex items-center gap-3 p-2">
                    <Globe className="h-4 w-4" />
                    <button
                      onClick={() => switchLocale("en")}
                      className="text-sm hover:text-foreground transition-colors"
                    >
                      {locale === "zh" ? "English" : "英文"}
                    </button>
                    <span className="text-muted-foreground">/</span>
                    <button
                      onClick={() => switchLocale("zh")}
                      className="text-sm hover:text-foreground transition-colors"
                    >
                      {locale === "zh" ? "中文" : "中文"}
                    </button>
                  </div>
                </div>

                {/* Auth Section */}
                <div className="border-t pt-4 mt-4">
                  {activeUser ? (
                    <div className="flex flex-col gap-2">
                      <LocaleLink
                        href="/my-creations"
                        className="p-2 hover:bg-accent rounded-md transition-colors"
                      >
                        {t('Header.myCreations')}
                      </LocaleLink>
                      <LocaleLink
                        href="/credits"
                        className="p-2 hover:bg-accent rounded-md transition-colors"
                      >
                        {t('Header.credits')}
                      </LocaleLink>
                      <LocaleLink
                        href="/settings"
                        className="p-2 hover:bg-accent rounded-md transition-colors"
                      >
                        {t('Header.settings')}
                      </LocaleLink>
                      <button
                        onClick={handleSignOut}
                        className="p-2 text-left text-destructive hover:bg-destructive/10 rounded-md transition-colors"
                      >
                        {t('Common.logout')}
                      </button>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      disabled={isAuthPending}
                      onClick={handleOpenSignIn}
                    >
                      {t('Common.login')}
                    </Button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

// Separate component to avoid hydration issues with credits
function CreditsDisplay({ userId }: { userId: string }) {
  const { balance } = useCredits(userId);
  return <span>{balance?.availableCredits ?? 0}</span>;
}
