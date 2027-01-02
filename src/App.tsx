import { useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { Button } from "@astryxdesign/core/Button";
import { Center } from "@astryxdesign/core/Center";
import { Heading } from "@astryxdesign/core/Heading";
import { Section } from "@astryxdesign/core/Section";
import { Theme } from "@astryxdesign/core/theme";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { defaultThemeSlug, themes } from "@/astryx-themes";
import { RestaurantShell } from "@/components/RestaurantShell";
import { AboutPage } from "@/pages/AboutPage";
import { AdminPage } from "@/pages/AdminPage";
import { ContactPage } from "@/pages/ContactPage";
import { HomePage } from "@/pages/HomePage";
import { MenuPage } from "@/pages/MenuPage";
import { QrMenuPage } from "@/pages/QrMenuPage";
import { ReservationsPage } from "@/pages/ReservationsPage";
import { RestaurantStoreProvider } from "@/services/restaurantStore";

function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <Section variant="transparent" padding={10}>
      <Center>
        <VStack gap={3} hAlign="center" maxWidth={420}>
          <Heading level={1} justify="center">
            Sayfa Bulunamadı
          </Heading>
          <Text type="body" color="secondary" justify="center">
            Aradığınız sayfa taşınmış olabilir. Ana sayfamıza dönerek menümüzü
            veya rezervasyon ekranımızı ziyaret edebilirsiniz.
          </Text>
          <Button
            variant="primary"
            label="Ana Sayfaya Dön"
            onClick={() => navigate("/")}
          />
        </VStack>
      </Center>
    </Section>
  );
}

export function App() {
  const [colorMode, setColorMode] = useState<"light" | "dark">("light");

  const toggleColorMode = () => {
    setColorMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <RestaurantStoreProvider>
      <Theme theme={themes[defaultThemeSlug]} mode={colorMode}>
        <RestaurantShell
          colorMode={colorMode}
          onToggleColorMode={toggleColorMode}
        >
          <Routes>
            <Route path="/" element={<QrMenuPage />} />
            <Route path="/vitrin" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/qr-menu" element={<QrMenuPage />} />
            <Route path="/hakkimizda" element={<AboutPage />} />
            <Route path="/rezervasyon" element={<ReservationsPage />} />
            <Route path="/iletisim" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </RestaurantShell>
      </Theme>
    </RestaurantStoreProvider>
  );
}
