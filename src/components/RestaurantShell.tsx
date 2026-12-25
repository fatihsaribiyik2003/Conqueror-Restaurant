import type { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Button } from "@astryxdesign/core/Button";
import { Center } from "@astryxdesign/core/Center";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Link } from "@astryxdesign/core/Link";
import { NavIcon } from "@astryxdesign/core/NavIcon";
import { Section } from "@astryxdesign/core/Section";
import {
  TopNav,
  TopNavHeading,
  TopNavItem,
} from "@astryxdesign/core/TopNav";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { Flame, Moon, Sun } from "lucide-react";
import { OPENING_HOURS, RESTAURANT_BRAND } from "@/data/restaurantData";

interface RestaurantShellProps {
  children: ReactNode;
  colorMode: "light" | "dark";
  onToggleColorMode: () => void;
}

const NAV_LINKS = [
  { path: "/", label: "Ana Sayfa" },
  { path: "/menu", label: "Menü" },
  { path: "/hakkimizda", label: "Hakkımızda" },
  { path: "/rezervasyon", label: "Rezervasyon" },
  { path: "/iletisim", label: "İletişim" },
] as const;

export function RestaurantShell({
  children,
  colorMode,
  onToggleColorMode,
}: RestaurantShellProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNav = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AppShell
      height="auto"
      variant="surface"
      contentPadding={0}
      topNav={
        <TopNav
          label="Conqueror Istanbul ana gezinti menüsü"
          heading={
            <TopNavHeading
              heading={RESTAURANT_BRAND.shortName}
              subheading="Karaköy • İstanbul"
              logo={<NavIcon icon={<Icon icon={Flame} size="sm" color="accent" />} />}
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
            </>
          }
          endContent={
            <HStack gap={2} vAlign="center">
              <IconButton
                variant="ghost"
                label={
                  colorMode === "light"
                    ? "Akşam atmosferine (koyu tema) geç"
                    : "Gündüz atmosferine (krem tema) geç"
                }
                tooltip={
                  colorMode === "light"
                    ? "Akşam Atmosferi (Koyu)"
                    : "Gündüz Atmosferi (Krem)"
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
                label="Masa Ayırtın"
                onClick={() => handleNav("/rezervasyon")}
              />
            </HStack>
          }
        />
      }
    >
      <VStack gap={0} width="100%">
        {children}

        <Section
          variant="muted"
          dividers={["top"]}
          paddingInline={6}
          paddingBlock={8}
          width="100%"
        >
          <Center axis="horizontal">
            <VStack gap={6} width="100%" maxWidth={1160}>
            <Grid columns={{ minWidth: 240, max: 4 }} gap={6}>
              <VStack gap={2}>
                <Heading level={3}>{RESTAURANT_BRAND.name}</Heading>
                <Text type="supporting" color="secondary">
                  {RESTAURANT_BRAND.slogan}. Açık meşe ateşi ve mevsimsel Anadolu
                  gastronomisi.
                </Text>
                <Text type="supporting" color="accent" weight="medium">
                  Kıyafet Kodu: {RESTAURANT_BRAND.dressCode}
                </Text>
              </VStack>

              <VStack gap={2}>
                <Text type="label" weight="semibold">
                  Keşfedin
                </Text>
                <VStack gap={1.5} hAlign="start">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      type="supporting"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.path);
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </VStack>
              </VStack>

              <VStack gap={2}>
                <Text type="label" weight="semibold">
                  Servis Saatleri
                </Text>
                <VStack gap={1}>
                  {OPENING_HOURS.map((row) => (
                    <VStack key={row.id} gap={0}>
                      <Text type="supporting" weight="medium">
                        {row.days}
                      </Text>
                      <Text type="supporting" color="secondary">
                        {row.hours}
                      </Text>
                    </VStack>
                  ))}
                </VStack>
              </VStack>

              <VStack gap={2}>
                <Text type="label" weight="semibold">
                  Konum &amp; Rezervasyon
                </Text>
                <Text type="supporting" color="secondary">
                  {RESTAURANT_BRAND.address}
                </Text>
                <Text type="supporting" weight="semibold">
                  {RESTAURANT_BRAND.phone}
                </Text>
                <Text type="supporting" color="secondary">
                  {RESTAURANT_BRAND.email}
                </Text>
              </VStack>
            </Grid>

            <Divider />

            <HStack gap={3} justify="between" vAlign="center" wrap="wrap">
              <Text type="supporting" color="secondary">
                © {new Date().getFullYear()} {RESTAURANT_BRAND.name}. Tüm hakları
                saklıdır.
              </Text>
              <Text type="supporting" color="secondary">
                Meta Astryx Design System ile geliştirilmiştir.
              </Text>
            </HStack>
            </VStack>
          </Center>
        </Section>
      </VStack>
    </AppShell>
  );
}
