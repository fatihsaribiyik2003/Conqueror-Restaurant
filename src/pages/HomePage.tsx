import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import { Link } from "@astryxdesign/core/Link";
import { List, ListItem } from "@astryxdesign/core/List";
import { Section } from "@astryxdesign/core/Section";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { DishCard, formatLira } from "@/components/DishCard";
import { DishDetailModal } from "@/components/DishDetailModal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  MENU_DISHES,
  OPENING_HOURS,
  RESTAURANT_BRAND,
  TASTING_COURSES,
  TASTING_MENU_META,
  TESTIMONIALS,
} from "@/data/restaurantData";
import type { DishItem } from "@/types/restaurant";

export function HomePage() {
  const navigate = useNavigate();
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);

  const leadSignature =
    MENU_DISHES.find((d) => d.id === "dish-short-rib") ?? MENU_DISHES[0];
  const companionDishes = MENU_DISHES.filter(
    (d) => d.id === "dish-burrata-fig" || d.id === "dish-grilled-octopus"
  );

  return (
    <VStack gap={0} width="100%">
      {/* 1. Asimetrik Editoryal Hero (5:7 Oranlı Monografi Düzeni — Sıfır Rozet, Sıfır Kutu) */}
      <Section
        variant="transparent"
        paddingInline={6}
        paddingBlockStart={8}
        paddingBlockEnd={10}
      >
        <Center axis="horizontal">
          <VStack width="100%" maxWidth={1160}>
            <Grid columns={isDesktop ? 12 : 1} gap={8} align="center">
              <GridSpan columns={isDesktop ? 5 : 1}>
                <VStack gap={5} hAlign="start">
                  <VStack gap={2}>
                    <Text type="supporting" color="accent" weight="semibold">
                      BOĞAZKESEN NO. 42 · KARAKÖY · İSTANBUL
                    </Text>
                    <Heading level={1} type="display-1" textWrap="balance">
                      {RESTAURANT_BRAND.slogan}
                    </Heading>
                    <Text type="body" color="secondary" textWrap="pretty">
                      {RESTAURANT_BRAND.heroSubheadline}
                    </Text>
                  </VStack>

                  <HStack gap={3} wrap="wrap" vAlign="center">
                    <Button
                      variant="primary"
                      size="lg"
                      label="Masa Ayırtın"
                      onClick={() => navigate("/rezervasyon")}
                    />
                    <Button
                      variant="secondary"
                      size="lg"
                      label="Mevsim Menüsü"
                      onClick={() => navigate("/menu")}
                    />
                  </HStack>

                  <VStack gap={2} width="100%">
                    <Divider />
                    <Text type="supporting" color="secondary" hasTabularNumbers>
                      Salı – Pazar · Öğle 12:00 &amp; Akşam 18:30 ·{" "}
                      {RESTAURANT_BRAND.phone}
                    </Text>
                  </VStack>
                </VStack>
              </GridSpan>

              <GridSpan columns={isDesktop ? 7 : 1}>
                <VStack gap={2}>
                  <AspectRatio ratio={4 / 3} fit="cover">
                    <img
                      src={RESTAURANT_BRAND.heroImageUrl}
                      alt="14 saat ağır ateş dana kaburga ve köz kemer patlıcanı beğendi"
                    />
                  </AspectRatio>
                  <HStack gap={2} justify="between" vAlign="center">
                    <Text type="supporting" color="secondary">
                      14 Saat Ağır Ateş Dana Kaburga, köz kemer patlıcanı beğendi
                    </Text>
                    <Text type="supporting" color="accent">
                      Kış Seçkisi
                    </Text>
                  </HStack>
                </VStack>
              </GridSpan>
            </Grid>
          </VStack>
        </Center>
      </Section>

      {/* 2. Mutfak Manifestosu & Tedarik Kaydı (4:8 Kaydırmalı Makale Düzeni) */}
      <Section
        variant="muted"
        dividers={["top", "bottom"]}
        paddingInline={6}
        paddingBlock={10}
      >
        <Center axis="horizontal">
          <VStack width="100%" maxWidth={1160}>
            <Grid columns={isDesktop ? 12 : 1} gap={8} align="start">
              <GridSpan columns={isDesktop ? 4 : 1}>
                <VStack gap={3}>
                  <Text type="supporting" color="accent" weight="semibold">
                    MUTFAK YAKLAŞIMI
                  </Text>
                  <Heading level={2} textWrap="balance">
                    {RESTAURANT_BRAND.introHeadline}
                  </Heading>
                  <Divider />
                  <VStack gap={1.5}>
                    <Text type="supporting" color="secondary">
                      Ateş: Çanakkale Akmeşe &amp; Zeytin Odunu
                    </Text>
                    <Text type="supporting" color="secondary">
                      Zeytinyağı: Ayvalık Erken Hasat Soğuk Sıkım
                    </Text>
                    <Text type="supporting" color="secondary">
                      Deniz: Karaburun &amp; Bozcaada Olta Balıkçıları
                    </Text>
                  </VStack>
                </VStack>
              </GridSpan>

              <GridSpan columns={isDesktop ? 8 : 1}>
                <VStack gap={4} hAlign="start" maxWidth={640}>
                  {RESTAURANT_BRAND.introParagraphs.map((paragraph, idx) => (
                    <Text key={idx} type="large">
                      {paragraph}
                    </Text>
                  ))}
                  <Link
                    href="/hakkimizda"
                    type="body"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/hakkimizda");
                    }}
                  >
                    Hanın restorasyon hikayesini ve mutfak ekibimizi tanıyın →
                  </Link>
                </VStack>
              </GridSpan>
            </Grid>
          </VStack>
        </Center>
      </Section>

      {/* 3. Asimetrik Tabak Diptiği (7:5 Oran — Tekrarlayan 4'lü Kart Izgarası Yerine) */}
      <Section variant="transparent" paddingInline={6} paddingBlock={10}>
        <Center axis="horizontal">
          <VStack gap={8} width="100%" maxWidth={1160}>
            <SectionHeader
              eyebrow="À La Carte Seçkiden"
              title="Ateşten ve Soğuk Kilerden Üç Tabak"
              action={
                <Link
                  href="/menu"
                  type="body"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/menu");
                  }}
                >
                  Tüm menüyü görüntüle →
                </Link>
              }
            />

            <Grid columns={isDesktop ? 12 : 1} gap={8} align="start">
              <GridSpan columns={isDesktop ? 7 : 1}>
                <DishCard
                  dish={leadSignature}
                  ratio={16 / 11}
                  onSelect={(d) => setSelectedDish(d)}
                />
              </GridSpan>

              <GridSpan columns={isDesktop ? 5 : 1}>
                <VStack gap={6}>
                  {companionDishes.map((dish) => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      ratio={16 / 10}
                      onSelect={(d) => setSelectedDish(d)}
                    />
                  ))}
                </VStack>
              </GridSpan>
            </Grid>
          </VStack>
        </Center>
      </Section>

      {/* 4. Basılı Tadım Menüsü Sayfası (Baş Şefin 5 Aşamalı Akşam Akışı) */}
      <Section
        variant="transparent"
        paddingInline={6}
        paddingBlockStart={2}
        paddingBlockEnd={10}
      >
        <Center axis="horizontal">
          <VStack width="100%" maxWidth={820}>
            <Card padding={8}>
              <VStack gap={6}>
                <VStack gap={1.5}>
                  <Text type="supporting" color="accent" weight="semibold">
                    BAŞ ŞEF KEREM SOYLU&apos;NUN AKŞAM KURGUSU
                  </Text>
                  <Heading level={2}>{TASTING_MENU_META.seasonTitle}</Heading>
                  <Text type="supporting" color="secondary">
                    {TASTING_MENU_META.availabilityNote}
                  </Text>
                </VStack>

                <Divider />

                <List hasDividers density="spacious" edge="flush">
                  {TASTING_COURSES.map((course) => (
                    <ListItem
                      key={course.courseNumber}
                      itemKey={course.courseNumber}
                      align="start"
                      startContent={
                        <Text type="body" color="accent" weight="semibold">
                          {course.courseNumber}.
                        </Text>
                      }
                      label={
                        <Text type="large" weight="medium">
                          {course.title}
                        </Text>
                      }
                      description={
                        <VStack gap={0.5}>
                          <Text type="body" color="secondary">
                            {course.provenance}
                          </Text>
                          <Text type="supporting" color="accent">
                            {course.pairing}
                          </Text>
                        </VStack>
                      }
                    />
                  ))}
                </List>

                <Divider />

                <HStack gap={4} justify="between" vAlign="center" wrap="wrap">
                  <VStack gap={0.5}>
                    <Text type="body" weight="semibold" hasTabularNumbers>
                      Kişi Başı{" "}
                      {formatLira(
                        TASTING_MENU_META.pricePerGuest,
                        TASTING_MENU_META.currency
                      )}
                    </Text>
                    <Text type="supporting" color="secondary" hasTabularNumbers>
                      Yerli üzüm ve botanik eşleşmesiyle +
                      {formatLira(
                        TASTING_MENU_META.pairingPrice,
                        TASTING_MENU_META.currency
                      )}
                    </Text>
                  </VStack>

                  <Button
                    variant="primary"
                    label="Tadım Menüsü İçin Masa Ayırtın"
                    onClick={() => navigate("/rezervasyon")}
                  />
                </HStack>
              </VStack>
            </Card>
          </VStack>
        </Center>
      </Section>

      {/* 5. Basın ve Misafir Notları (Kart, Avatar ve Yıldız İkonu Olmayan Saf Tipografik Alıntılar) */}
      <Section
        variant="muted"
        dividers={["top", "bottom"]}
        paddingInline={6}
        paddingBlock={10}
      >
        <Center axis="horizontal">
          <VStack gap={6} width="100%" maxWidth={1160}>
            <Text type="supporting" color="accent" weight="semibold">
              DEĞERLENDİRMELER &amp; NOTLAR
            </Text>

            <Grid columns={{ minWidth: 280, max: 3 }} gap={8} align="start">
              {TESTIMONIALS.map((review) => (
                <VStack key={review.id} gap={3}>
                  <Divider />
                  <Heading level={3}>“{review.quote}”</Heading>
                  <Text type="supporting" color="secondary">
                    {review.guestName} — {review.guestTitle} (
                    {review.visitContext})
                  </Text>
                </VStack>
              ))}
            </Grid>
          </VStack>
        </Center>
      </Section>

      {/* 6. Konum & Haftalık Servis Cetveli (Çerçevesiz İki Sütunlu Mimari Kapanış) */}
      <Section variant="transparent" paddingInline={6} paddingBlock={10}>
        <Center axis="horizontal">
          <VStack width="100%" maxWidth={1160}>
            <Grid columns={isDesktop ? 12 : 1} gap={8} align="start">
              <GridSpan columns={isDesktop ? 6 : 1}>
                <VStack gap={4} hAlign="start" maxWidth={480}>
                  <Text type="supporting" color="accent" weight="semibold">
                    ZİYARET &amp; REZERVASYON
                  </Text>
                  <Heading level={2}>
                    Boğazkesen Caddesi No. 42, Karaköy
                  </Heading>
                  <Text type="body" color="secondary">
                    {RESTAURANT_BRAND.address}. {RESTAURANT_BRAND.valetInfo}
                  </Text>
                  <Text type="supporting" color="secondary">
                    Doğrudan Masa Hattı: {RESTAURANT_BRAND.phone}
                  </Text>
                  <HStack gap={3} wrap="wrap">
                    <Button
                      variant="primary"
                      size="lg"
                      label="Online Rezervasyon"
                      onClick={() => navigate("/rezervasyon")}
                    />
                    <Button
                      variant="secondary"
                      size="lg"
                      label="Ulaşım & İletişim"
                      onClick={() => navigate("/iletisim")}
                    />
                  </HStack>
                </VStack>
              </GridSpan>

              <GridSpan columns={isDesktop ? 6 : 1}>
                <VStack gap={3}>
                  <Text type="supporting" color="accent" weight="semibold">
                    SERVİS SAATLERİ
                  </Text>
                  <List hasDividers density="spacious" edge="flush">
                    {OPENING_HOURS.map((row) => (
                      <ListItem
                        key={row.id}
                        itemKey={row.id}
                        label={row.days}
                        description={
                          <Text type="supporting" color="secondary">
                            {row.note}
                          </Text>
                        }
                        endContent={
                          <Text
                            type="body"
                            weight="medium"
                            color={
                              row.hours === "Kapalı" ? "secondary" : "primary"
                            }
                            hasTabularNumbers
                          >
                            {row.hours}
                          </Text>
                        }
                      />
                    ))}
                  </List>
                </VStack>
              </GridSpan>
            </Grid>
          </VStack>
        </Center>
      </Section>

      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onNavigateToReservation={() => navigate("/rezervasyon")}
      />
    </VStack>
  );
}
