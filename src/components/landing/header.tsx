"use client";

import { useState, useEffect, useTransition } from "react";
import { Menu, Globe, Gem, Sparkles, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { useLocalePathname, useLocaleRouter, LocaleLink } from "@/i18n/navigation";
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
import {
  headerInterior,
  headerOutdoor,
  headerRealEstate,
} from "@/config/navigation";
import { PRO_OFFER } from "@/config/room-billing";
import { NanoVideoLogo } from "@/components/nanovideo-logo";
import type { User } from "@/lib/auth/client";
import { useSigninModal } from "@/hooks/use-signin-modal";
import { authClient } from "@/lib/auth/client";
import { toast } from "sonner";

const PRO_PER_RENDER = PRO_OFFER.perRender;

export function LandingHeader({ user }: { user?: User | null }) {
  const signInModal = useSigninModal();
  const t = useTranslations();
  const locale = useLocale();
  const pathname = useLocalePathname();
  const router = useLocaleRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [, startTransition] = useTransition();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);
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
    setMobileMenuOpen(false);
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
    if (signingOut) return;
    setSigningOut(true);
    try {
      const result = await authClient.signOut();
      if (result && typeof result === "object" && "error" in result && result.error) {
        toast.error("Failed to sign out. Please try again.");
        return;
      }
      useCreditsStore.getState().reset();
      setMobileMenuOpen(false);
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Failed to sign out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const switchLocale = (newLocale: string) => {
    startTransition(() => {
      router.push(pathname, { locale: newLocale });
    });
  };

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-200",
        scrolled
          ? "border-border bg-background/95 shadow-xs backdrop-blur-md"
          : "border-border/70 bg-background/90 backdrop-blur-sm"
      )}
    >
      <div className="container mx-auto max-w-7xl px-4">
        {/* Desktop Navigation */}
        <nav className="hidden h-16 items-center justify-between lg:flex">
          {/* Left: Brand + Primary Links (Raphael-style compact alignment) */}
          <div className="flex items-center gap-6">
            <LocaleLink href="/" className="flex items-center shrink-0">
              <NanoVideoLogo variant="icon-text" />
            </LocaleLink>

            <NavigationMenu className="[--radix-navigation-menu-viewport-width:560px]">
              <NavigationMenuList className="gap-0.5">
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-sm font-medium text-foreground/85 hover:bg-muted hover:text-foreground">
                    Interior
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[520px] grid-cols-2 gap-1 p-2.5">
                      {headerInterior.map((item) => (
                        <li key={item.id}>
                          <NavigationMenuLink asChild>
                            <LocaleLink
                              href={item.href}
                              className="flex items-start justify-between gap-2 rounded-xl px-3 py-2.5 leading-none no-underline outline-none transition-colors hover:bg-muted"
                            >
                              <div className="space-y-1">
                                <div className="text-sm font-semibold text-foreground">
                                  {item.title}
                                </div>
                                <div className="text-xs leading-snug text-muted-foreground">
                                  {item.subtitle}
                                </div>
                              </div>
                              {"badge" in item && item.badge && (
                                <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                                  {item.badge}
                                </span>
                              )}
                            </LocaleLink>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-sm font-medium text-foreground/85 hover:bg-muted hover:text-foreground">
                    Outdoor
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[520px] grid-cols-2 gap-1 p-2.5">
                      {headerOutdoor.map((item) => (
                        <li key={item.id}>
                          <NavigationMenuLink asChild>
                            <LocaleLink
                              href={item.href}
                              className="flex items-start justify-between gap-2 rounded-xl px-3 py-2.5 leading-none no-underline outline-none transition-colors hover:bg-muted"
                            >
                              <div className="space-y-1">
                                <div className="text-sm font-semibold text-foreground">
                                  {item.title}
                                </div>
                                <div className="text-xs leading-snug text-muted-foreground">
                                  {item.subtitle}
                                </div>
                              </div>
                              {"badge" in item && item.badge && (
                                <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                                  {item.badge}
                                </span>
                              )}
                            </LocaleLink>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-sm font-medium text-foreground/85 hover:bg-muted hover:text-foreground">
                    Real Estate
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[520px] grid-cols-2 gap-1 p-2.5">
                      {headerRealEstate.map((item) => (
                        <li key={item.id}>
                          <NavigationMenuLink asChild>
                            <LocaleLink
                              href={item.href}
                              className="flex items-start justify-between gap-2 rounded-xl px-3 py-2.5 leading-none no-underline outline-none transition-colors hover:bg-muted"
                            >
                              <div className="space-y-1">
                                <div className="text-sm font-semibold text-foreground">
                                  {item.title}
                                </div>
                                <div className="text-xs leading-snug text-muted-foreground">
                                  {item.subtitle}
                                </div>
                              </div>
                              {"badge" in item && item.badge && (
                                <span className="shrink-0 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                                  {item.badge}
                                </span>
                              )}
                            </LocaleLink>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <LocaleLink
                      href="/pricing"
                      className="inline-flex h-9 items-center justify-center rounded-md px-3.5 text-sm font-medium text-foreground/85 transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {t("Header.pricing")}
                    </LocaleLink>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right Section: Raphael-style Upgrade Pill + Theme + Locale + Auth */}
          <div className="flex items-center gap-2.5">
            <LocaleLink
              href="/pricing"
              className="relative inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/8 px-3.5 py-1.5 text-xs font-semibold text-primary transition-all hover:border-primary/50 hover:bg-primary/14"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Get Credits</span>
              <span className="absolute -right-1.5 -top-2.5 rounded-full bg-primary px-1.5 py-0.5 text-[9px] font-bold leading-none text-primary-foreground shadow-xs">
                {PRO_PER_RENDER}+
              </span>
            </LocaleLink>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Switch language"
                  className="inline-flex h-8 items-center gap-1 rounded-full px-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Globe className="h-4 w-4" />
                  <span>{locale.toUpperCase()}</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="min-w-[120px] border-border bg-popover shadow-lg"
              >
                <DropdownMenuItem
                  onClick={() => switchLocale("en")}
                  className="cursor-pointer"
                >
                  English
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => switchLocale("zh")}
                  className="cursor-pointer"
                >
                  中文
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {activeUser && (
              <LocaleLink
                href="/credits"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/70 px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
              >
                <Gem className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                <CreditsDisplay userId={activeUser.id} />
              </LocaleLink>
            )}

            {activeUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Open account menu"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-muted text-xs font-bold text-foreground transition-colors hover:border-primary/40"
                  >
                    {activeUser.name?.[0]?.toUpperCase() ||
                      activeUser.email?.[0]?.toUpperCase()}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-48 border-border bg-popover shadow-lg"
                >
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <LocaleLink href="/my-creations">
                      {t("Header.myCreations")}
                    </LocaleLink>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <LocaleLink href="/credits">{t("Header.credits")}</LocaleLink>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <LocaleLink href="/settings">
                      {t("Header.settings")}
                    </LocaleLink>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    disabled={signingOut}
                    className="cursor-pointer text-destructive focus:text-destructive"
                    onClick={handleSignOut}
                  >
                    {t("Common.logout")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="outline"
                size="sm"
                disabled={isAuthPending}
                onClick={handleOpenSignIn}
                className="h-8 rounded-full border-border bg-card px-4 text-xs font-semibold text-foreground hover:bg-muted"
              >
                {t("Common.login")}
              </Button>
            )}
          </div>
        </nav>

        {/* Mobile Navigation */}
        <div className="flex h-16 items-center justify-between lg:hidden">
          <LocaleLink href="/" className="flex items-center">
            <NanoVideoLogo variant="icon-text" />
          </LocaleLink>

          <div className="flex items-center gap-2">
            <LocaleLink
              href="/pricing"
              className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-primary/8 px-2.5 py-1 text-xs font-semibold text-primary"
            >
              <Sparkles className="h-3 w-3" />
              Credits
            </LocaleLink>

            {activeUser && (
              <div className="flex items-center gap-1 rounded-full border border-border bg-muted px-2 py-1">
                <Gem className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                <span className="text-xs font-semibold">
                  <CreditsDisplay userId={activeUser.id} />
                </span>
              </div>
            )}

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>
                    <LocaleLink href="/" className="flex items-center">
                      <NanoVideoLogo variant="icon-text" />
                    </LocaleLink>
                  </SheetTitle>
                </SheetHeader>

                <div className="mt-6 flex flex-col gap-3">
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="interior" className="border-b-0">
                      <AccordionTrigger className="py-2 font-semibold hover:no-underline">
                        Interior
                      </AccordionTrigger>
                      <AccordionContent className="space-y-1">
                        {headerInterior.map((item) => (
                          <LocaleLink
                            key={item.id}
                            href={item.href}
                            className="block rounded-lg px-2.5 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                          >
                            {item.title}
                          </LocaleLink>
                        ))}
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="outdoor" className="border-b-0">
                      <AccordionTrigger className="py-2 font-semibold hover:no-underline">
                        Outdoor &amp; Yard
                      </AccordionTrigger>
                      <AccordionContent className="space-y-1">
                        {headerOutdoor.map((item) => (
                          <LocaleLink
                            key={item.id}
                            href={item.href}
                            className="block rounded-lg px-2.5 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                          >
                            {item.title}
                          </LocaleLink>
                        ))}
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="realestate" className="border-b-0">
                      <AccordionTrigger className="py-2 font-semibold hover:no-underline">
                        Real Estate &amp; Staging
                      </AccordionTrigger>
                      <AccordionContent className="space-y-1">
                        {headerRealEstate.map((item) => (
                          <LocaleLink
                            key={item.id}
                            href={item.href}
                            className="block rounded-lg px-2.5 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                          >
                            {item.title}
                          </LocaleLink>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  <LocaleLink
                    href="/pricing"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-2 py-2 font-semibold hover:bg-muted"
                  >
                    {t("Header.pricing")}
                  </LocaleLink>

                  <div className="flex items-center justify-between px-2 py-2">
                    <div className="flex items-center gap-2.5">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <button
                        type="button"
                        onClick={() => switchLocale("en")}
                        className="text-sm font-medium hover:text-primary"
                      >
                        English
                      </button>
                      <span className="text-muted-foreground">/</span>
                      <button
                        type="button"
                        onClick={() => switchLocale("zh")}
                        className="text-sm font-medium hover:text-primary"
                      >
                        中文
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={toggleTheme}
                      aria-label="Toggle color theme"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground"
                    >
                      {mounted && resolvedTheme === "dark" ? (
                        <Sun className="h-4 w-4" />
                      ) : (
                        <Moon className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-4 border-t pt-4">
                  {activeUser ? (
                    <div className="flex flex-col gap-1.5">
                      <LocaleLink
                        href="/my-creations"
                        className="rounded-lg p-2 text-sm hover:bg-muted"
                      >
                        {t("Header.myCreations")}
                      </LocaleLink>
                      <LocaleLink
                        href="/credits"
                        className="rounded-lg p-2 text-sm hover:bg-muted"
                      >
                        {t("Header.credits")}
                      </LocaleLink>
                      <LocaleLink
                        href="/settings"
                        className="rounded-lg p-2 text-sm hover:bg-muted"
                      >
                        {t("Header.settings")}
                      </LocaleLink>
                      <button
                        type="button"
                        disabled={signingOut}
                        onClick={handleSignOut}
                        className="rounded-lg p-2 text-left text-sm text-destructive hover:bg-destructive/10 disabled:opacity-60"
                      >
                        {t("Common.logout")}
                      </button>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      disabled={isAuthPending}
                      onClick={handleOpenSignIn}
                      className="w-full"
                    >
                      {t("Common.login")}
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

function CreditsDisplay({ userId }: { userId: string }) {
  const { balance } = useCredits(userId);
  return <span>{balance?.availableCredits ?? 0}</span>;
}
