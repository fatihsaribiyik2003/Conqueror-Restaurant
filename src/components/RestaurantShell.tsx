import { type ReactNode, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Button } from "@astryxdesign/core/Button";
import { Center } from "@astryxdesign/core/Center";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Link } from "@astryxdesign/core/Link";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Section } from "@astryxdesign/core/Section";
import { Theme } from "@astryxdesign/core/theme";
import {
  TopNav,
  TopNavHeading,
  TopNavItem,
} from "@astryxdesign/core/TopNav";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { Moon, Sun } from "lucide-react";
import { defaultThemeSlug, themes } from "@/astryx-themes";
import { OPENING_HOURS, RESTAURANT_BRAND } from "@/data/restaurantData";

interface RestaurantShellProps {
  children: ReactNode;
  colorMode: "light" | "dark";
  onToggleColorMode: () => void;
}

const NAV_LINKS = [
  { path: "/", label: "Ana Sayfa" },
  { path: "/menu", label: "Menü" },
  { path: "/qr-menu", label: "QR Menü" },
  { path: "/hakkimizda", label: "Hikayemiz" },
  { path: "/iletisim", label: "İletişim" },
] as const;

export function RestaurantShell({
  children,
  colorMode,
  onToggleColorMode,
}: RestaurantShellProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)));
      setScrollProgress(pct);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, [location.pathname]);

  const handleNav = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Ana sayfa (/), QR Menü ve Yönetim Paneli kendi tam ekran mobil/çekmece kabuğuna sahiptir
  const isStandaloneSurface =
    location.pathname === "/" ||
    location.pathname.startsWith("/qr-menu") ||
    location.pathname.startsWith("/admin");

  if (isStandaloneSurface) {
    return <>{children}</>;
  }

  return (
    <AppShell
      height="auto"
      variant="surface"
      contentPadding={0}
      topNav={
        <Theme theme={themes[defaultThemeSlug]} mode="dark">
          <VStack gap={1.5} width="100%">
            <TopNav
              label="Conqueror yüzen ana gezinti menüsü"
              heading={
                <TopNavHeading
                  heading={RESTAURANT_BRAND.shortName}
                  subheading="Restaurant · Ocakbaşı &amp; Fırın"
                  headingHref="/"
                />
              }
              centerContent={
                <>
                  {NAV_LINKS.map((item) => (
                    <TopNavItem
                      key={item.path}
                      label={item.label}
                      href={item.path}
                      isSelected={location.pathname === item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.path);
                      }}
                    />
                  ))}
                  <TopNavItem
                    label="Yönetim"
                    href="/admin"
                    isSelected={location.pathname.startsWith("/admin")}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav("/admin");
                    }}
                  />
                </>
              }
              endContent={
                <HStack gap={2} vAlign="center">
                  <IconButton
                    variant="ghost"
                    label={
                      colorMode === "light"
                        ? "Koyu orman-espresso atmosferine geç"
                        : "Sıcak keten atmosferine geç"
                    }
                    tooltip={
                      colorMode === "light"
                        ? "Akşam Atmosferi"
                        : "Gündüz Atmosferi"
                    }
                    icon={
                      <Icon
                        icon={colorMode === "light" ? Moon : Sun}
                        size="sm"
                      />
                    }
                    onClick={onToggleColorMode}
                  />
                  <Button
                    variant="primary"
                    size="md"
                    label="Masa Rezervasyonu"
                    onClick={() => handleNav("/rezervasyon")}
                  />
                </HStack>
              }
            />

            <Center axis="horizontal">
              <VStack width="100%" maxWidth={1080} paddingInline={6}>
                <ProgressBar
                  label="Sayfa kaydırma ilerlemesi"
                  isLabelHidden
                  value={scrollProgress}
                  max={100}
                  variant="accent"
                />
              </VStack>
            </Center>
          </VStack>
        </Theme>
      }
    >
      <VStack gap={0} width="100%">
        {children}

        {/* Koyu Orman Yeşili & Espresso Uyumlu Alt Bilgi Alanı */}
        <Theme theme={themes[defaultThemeSlug]} mode="dark">
          <Section
            variant="section"
            dividers={["top"]}
            paddingInline={6}
            paddingBlock={10}
            width="100%"
          >
            <Center axis="horizontal">
              <VStack gap={8} width="100%" maxWidth={1160}>
                <Grid columns={isDesktop ? 12 : 1} gap={8} align="start">
                  <GridSpan columns={isDesktop ? 5 : 1}>
                    <VStack gap={3} maxWidth={420}>
                      <Text type="supporting" color="accent" weight="semibold">
                        CONQUEROR RESTAURANT
                      </Text>
                      <Heading level={2}>{RESTAURANT_BRAND.name}</Heading>
                      <Text type="body" color="secondary">
                        {RESTAURANT_BRAND.heroSubheadline}
                      </Text>
                    </VStack>
                  </GridSpan>

                  <GridSpan columns={isDesktop ? 3 : 1}>
                    <VStack gap={2}>
                      <Text type="supporting" color="accent" weight="semibold">
                        BAĞLANTILAR
                      </Text>
                      <VStack gap={1.5} hAlign="start">
                        {NAV_LINKS.map((item) => (
                          <Link
                            key={item.path}
                            href={item.path}
                            type="body"
                            onClick={(e) => {
                              e.preventDefault();
                              handleNav(item.path);
                            }}
                          >
                            {item.label}
                          </Link>
                        ))}
                        <Link
                          href="/rezervasyon"
                          type="body"
                          onClick={(e) => {
                            e.preventDefault();
                            handleNav("/rezervasyon");
                          }}
                        >
                          Masa Rezervasyonu
                        </Link>
                        <Link
                          href="/admin"
                          type="supporting"
                          onClick={(e) => {
                            e.preventDefault();
                            handleNav("/admin");
                          }}
                        >
                          Yönetim &amp; QR Üretici (/admin)
                        </Link>
                      </VStack>
                    </VStack>
                  </GridSpan>

                  <GridSpan columns={isDesktop ? 4 : 1}>
                    <VStack gap={3}>
                      <Text type="supporting" color="accent" weight="semibold">
                        SERVİS SAATLERİ &amp; İLETİŞİM
                      </Text>
                      <VStack gap={1.5}>
                        {OPENING_HOURS.map((row) => (
                          <HStack
                            key={row.id}
                            gap={2}
                            justify="between"
                            vAlign="start"
                          >
                            <Text type="supporting" weight="medium">
                              {row.days}
                            </Text>
                            <Text
                              type="supporting"
                              color="secondary"
                              hasTabularNumbers
                            >
                              {row.hours}
                            </Text>
                          </HStack>
                        ))}
                      </VStack>
                      <Divider />
                      <Text type="supporting" color="secondary">
                        {RESTAURANT_BRAND.address}
                      </Text>
                      <Text type="supporting" weight="semibold" hasTabularNumbers>
                        {RESTAURANT_BRAND.phone} · {RESTAURANT_BRAND.email}
                      </Text>
                    </VStack>
                  </GridSpan>
                </Grid>

                <Divider />

                <HStack gap={3} justify="between" vAlign="center" wrap="wrap">
                  <Text type="supporting" color="secondary">
                    © {new Date().getFullYear()} {RESTAURANT_BRAND.name}. Tüm
                    hakları saklıdır.
                  </Text>
                  <Text type="supporting" color="secondary">
                    {RESTAURANT_BRAND.dressCode} · {RESTAURANT_BRAND.valetInfo}
                  </Text>
                </HStack>
              </VStack>
            </Center>
          </Section>
        </Theme>
      </VStack>
    </AppShell>
  );
}
