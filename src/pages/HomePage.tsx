import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Carousel } from "@astryxdesign/core/Carousel";
import { Center } from "@astryxdesign/core/Center";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import { List, ListItem } from "@astryxdesign/core/List";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Section } from "@astryxdesign/core/Section";
import { Step, Stepper } from "@astryxdesign/core/Stepper";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { Theme } from "@astryxdesign/core/theme";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { defaultThemeSlug, themes } from "@/astryx-themes";
import { formatDishNotes, formatLira } from "@/components/DishCard";
import { DishDetailModal } from "@/components/DishDetailModal";
import { KitchenToTableCanvas } from "@/components/KitchenToTableCanvas";
import { SectionHeader } from "@/components/SectionHeader";
import {
  CULINARY_MARQUEE_HIGHLIGHTS,
  KITCHEN_PROCESS_STEPS,
  KITCHEN_TO_TABLE_PAIR,
  OPENING_HOURS,
  RESTAURANT_BRAND,
  TESTIMONIALS,
} from "@/data/restaurantData";
import { useRestaurantStore } from "@/services/restaurantStore";
import type { DishItem, ReviewCategory } from "@/types/restaurant";

type GallerySpeed = "paused" | "slow" | "normal" | "fast";

const SPEED_INTERVAL_MS: Record<Exclude<GallerySpeed, "paused">, number> = {
  slow: 3600,
  normal: 2200,
  fast: 1200,
};

const REVIEW_TABS: Array<"Tüm Yorumlar" | ReviewCategory> = [
  "Tüm Yorumlar",
  "Akşam Yemeği",
  "Kahvaltı",
  "Özel Davet",
];

export function HomePage() {
  const navigate = useNavigate();
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const { dishes } = useRestaurantStore();

  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);

  // 1. Scroll-Driven & Otomatik İmza Yemek Sahnesi (Manuel kaydırmada otomatik durur)
  const stageDishes = useMemo(() => {
    const withStage = dishes.filter((d) => Boolean(d.showcaseStage));
    return withStage.length > 0 ? withStage : dishes.slice(0, 4);
  }, [dishes]);

  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [isStageAutoPlaying, setIsStageAutoPlaying] = useState<boolean>(true);
  const stageSectionRef = useRef<HTMLDivElement | null>(null);
  const initialScrollYRef = useRef<number>(0);

  useEffect(() => {
    initialScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      // Kullanıcı manuel kaydırdığında otomatik sahne geçişini durdur
      if (Math.abs(window.scrollY - initialScrollYRef.current) > 28) {
        setIsStageAutoPlaying(false);
      }

      const el = stageSectionRef.current;
      if (!el || stageDishes.length <= 1) {
        return;
      }
      const rect = el.getBoundingClientRect();
      const scrollableSpan = Math.max(260, rect.height * 0.75);
      if (rect.top <= 140 && rect.bottom >= 240) {
        const progressed = Math.min(
          1,
          Math.max(0, (140 - rect.top) / scrollableSpan)
        );
        const idx = Math.min(
          stageDishes.length - 1,
          Math.floor(progressed * stageDishes.length)
        );
        setActiveStageIdx(idx);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [stageDishes.length]);

  useEffect(() => {
    if (!isStageAutoPlaying || stageDishes.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % stageDishes.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isStageAutoPlaying, stageDishes.length]);

  const activeStageDish = stageDishes[activeStageIdx] ?? stageDishes[0];
  const stageMood = activeStageDish?.showcaseStage?.moodMode ?? "dark";

  // 2. Hız Ayarlı Kayan Tabak Galerisi
  const [gallerySpeed, setGallerySpeed] = useState<GallerySpeed>("normal");
  const [marqueeOffsetIndex, setMarqueeOffsetIndex] = useState<number>(0);

  useEffect(() => {
    if (gallerySpeed === "paused" || dishes.length === 0) {
      return;
    }
    const interval = window.setInterval(() => {
      setMarqueeOffsetIndex((prev) => (prev + 1) % dishes.length);
    }, SPEED_INTERVAL_MS[gallerySpeed]);
    return () => window.clearInterval(interval);
  }, [gallerySpeed, dishes.length]);

  const rotatedGalleryDishes = useMemo(() => {
    if (dishes.length === 0) {
      return [];
    }
    const idx = marqueeOffsetIndex % dishes.length;
    return [...dishes.slice(idx), ...dishes.slice(0, idx)];
  }, [dishes, marqueeOffsetIndex]);

  // 4. Dikey İlerleme Çubuklu 4 Adımlı Süreç Sahnesi
  const [activeProcessStep, setActiveProcessStep] = useState<number>(0);
  const processSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScrollProcess = () => {
      const el = processSectionRef.current;
      if (!el) {
        return;
      }
      const rect = el.getBoundingClientRect();
      const viewTrigger = window.innerHeight * 0.45;
      if (rect.top < viewTrigger && rect.bottom > 180) {
        const ratio = Math.min(
          0.99,
          Math.max(0, (viewTrigger - rect.top) / Math.max(280, rect.height * 0.7))
        );
        const stepIdx = Math.floor(ratio * KITCHEN_PROCESS_STEPS.length);
        setActiveProcessStep(stepIdx);
      }
    };

    window.addEventListener("scroll", onScrollProcess, { passive: true });
    return () => window.removeEventListener("scroll", onScrollProcess);
  }, []);

  const currentProcess =
    KITCHEN_PROCESS_STEPS[activeProcessStep] ?? KITCHEN_PROCESS_STEPS[0];
  const processProgressPct =
    ((activeProcessStep + 1) / KITCHEN_PROCESS_STEPS.length) * 100;

  // 5. Filtrelenebilir Müşteri Deneyimleri
  const [reviewFilter, setReviewFilter] =
    useState<"Tüm Yorumlar" | ReviewCategory>("Tüm Yorumlar");

  const filteredReviews = useMemo(() => {
    if (reviewFilter === "Tüm Yorumlar") {
      return TESTIMONIALS;
    }
    return TESTIMONIALS.filter((r) => r.category === reviewFilter);
  }, [reviewFilter]);

  return (
    <VStack gap={0} width="100%">
      {/* BÖLÜM 1: Açılış & Scroll-Driven Dinamik Atmosferli İmza Tabak Sahnesi */}
      <Theme theme={themes[defaultThemeSlug]} mode={stageMood}>
        <Section
          ref={stageSectionRef}
          variant="section"
          dividers={["bottom"]}
          paddingInline={6}
          paddingBlockStart={8}
          paddingBlockEnd={10}
        >
          <Center axis="horizontal">
            <VStack gap={6} width="100%" maxWidth={1160}>
              {/* Arka Plan Büyük Editoryal Sahne Başlığı ve Sahne Göstergesi */}
              <HStack gap={3} justify="between" vAlign="center" wrap="wrap">
                <Text type="supporting" color="accent" weight="semibold">
                  {activeStageDish?.showcaseStage?.kicker ??
                    "CONQUEROR RESTAURANT · İMZA SAHNE"}
                </Text>
                <Text type="supporting" color="secondary" hasTabularNumbers>
                  Sahne 0{activeStageIdx + 1} / 0{stageDishes.length} ·{" "}
                  {isStageAutoPlaying
                    ? "Otomatik Akış (Kaydırınca Durur)"
                    : "Manuel Kaydırma Modu"}
                </Text>
              </HStack>

              <Heading level={1} type="display-1" textWrap="balance">
                {activeStageDish?.showcaseStage?.backdropWord ??
                  RESTAURANT_BRAND.shortName}{" "}
                — {RESTAURANT_BRAND.slogan}
              </Heading>

              {/* Solda Çakışmayan Bilgi Kartı + Sağda Yüzen İmza Tabak Sahnesi */}
              {activeStageDish && (
                <Grid columns={isDesktop ? 12 : 1} gap={8} align="center">
                  <GridSpan columns={isDesktop ? 5 : 1}>
                    <Card padding={6} elevation="med">
                      <VStack gap={4} hAlign="start">
                        <HStack
                          gap={2}
                          justify="between"
                          vAlign="center"
                          width="100%"
                          wrap="wrap"
                        >
                          <Text
                            type="supporting"
                            color="accent"
                            weight="semibold"
                          >
                            {formatDishNotes(activeStageDish.tags)}
                          </Text>
                          {activeStageDish.isChefDailySpecial && (
                            <Badge
                              label="Günün Şef Önerisi"
                              variant="warning"
                            />
                          )}
                        </HStack>

                        <VStack gap={1.5}>
                          <Heading level={2}>{activeStageDish.name}</Heading>
                          <Text type="body" color="secondary">
                            {activeStageDish.description}
                          </Text>
                        </VStack>

                        <Text type="supporting" color="accent">
                          {activeStageDish.showcaseStage?.pairingNote}
                        </Text>

                        <Divider />

                        <HStack
                          gap={3}
                          justify="between"
                          vAlign="center"
                          width="100%"
                          wrap="wrap"
                        >
                          <Text
                            type="large"
                            weight="bold"
                            color="accent"
                            hasTabularNumbers
                          >
                            {formatLira(
                              activeStageDish.price,
                              activeStageDish.currency
                            )}
                          </Text>

                          <HStack gap={2} wrap="wrap">
                            <Button
                              variant="primary"
                              label="Menüde Gör"
                              onClick={() => setSelectedDish(activeStageDish)}
                            />
                            <Button
                              variant="secondary"
                              label="Masa Ayırt"
                              onClick={() => navigate("/rezervasyon")}
                            />
                          </HStack>
                        </HStack>
                      </VStack>
                    </Card>
                  </GridSpan>

                  <GridSpan columns={isDesktop ? 7 : 1}>
                    <VStack gap={3}>
                      <Card padding={0} elevation="high">
                        <AspectRatio ratio={16 / 11} fit="cover">
                          <img
                            src={activeStageDish.imageUrl}
                            alt={activeStageDish.name}
                          />
                        </AspectRatio>
                      </Card>

                      {/* Sahne Seçici Sekmeler */}
                      <HStack gap={2} wrap="wrap" justify="between">
                        {stageDishes.map((dish, idx) => (
                          <Button
                            key={dish.id}
                            size="sm"
                            variant={
                              idx === activeStageIdx ? "primary" : "secondary"
                            }
                            label={`0${idx + 1}. ${dish.name}`}
                            onClick={() => {
                              setIsStageAutoPlaying(false);
                              setActiveStageIdx(idx);
                            }}
                          />
                        ))}
                      </HStack>
                    </VStack>
                  </GridSpan>
                </Grid>
              )}
            </VStack>
          </Center>
        </Section>
      </Theme>

      {/* BÖLÜM 2: Kayan Lezzet Vurguları Şeridi + Hız Ayarlı Kayan Tabak Galerisi */}
      <Section
        variant="muted"
        dividers={["bottom"]}
        paddingInline={6}
        paddingBlock={8}
      >
        <Center axis="horizontal">
          <VStack gap={6} width="100%" maxWidth={1160}>
            {/* Mutfak Vurguları Kayan Şerit */}
            <Carousel gap={3} hasButtons={false} hasEdgeFade>
              {CULINARY_MARQUEE_HIGHLIGHTS.map((highlight, idx) => (
                <Card key={idx} variant="default" padding={3}>
                  <HStack gap={2} vAlign="center">
                    <Text type="supporting" color="accent" weight="bold">
                      0{idx + 1}
                    </Text>
                    <Text type="label" weight="semibold">
                      {highlight}
                    </Text>
                  </HStack>
                </Card>
              ))}
            </Carousel>

            <Divider />

            {/* Hız Ayarlı Kayan Tabak Galerisi */}
            <HStack gap={3} justify="between" vAlign="end" wrap="wrap">
              <SectionHeader
                eyebrow="Canlı Mutfak Akışı"
                title="Fırından ve Ocaktan Gerçek Tabaklar"
                subtitle="Akış hızını ayarlayabilir veya incelemek istediğiniz yemeğe dokunabilirsiniz."
              />

              <HStack gap={1.5} vAlign="center" wrap="wrap">
                <Text type="supporting" color="secondary">
                  Akış Hızı:
                </Text>
                {(
                  [
                    { id: "paused", label: "Duraklat" },
                    { id: "slow", label: "Yavaş" },
                    { id: "normal", label: "Normal" },
                    { id: "fast", label: "Hızlı" },
                  ] as const
                ).map((opt) => (
                  <Button
                    key={opt.id}
                    size="sm"
                    variant={gallerySpeed === opt.id ? "primary" : "secondary"}
                    label={opt.label}
                    onClick={() => setGallerySpeed(opt.id)}
                  />
                ))}
              </HStack>
            </HStack>

            <Carousel gap={4} hasButtons hasEdgeFade hasSnap>
              {rotatedGalleryDishes.map((dish) => (
                <ClickableCard
                  key={dish.id}
                  width={290}
                  padding={0}
                  elevation="low"
                  label={`${dish.name} tabağını incele`}
                  onClick={() => setSelectedDish(dish)}
                >
                  <AspectRatio ratio={4 / 3} fit="cover">
                    <img src={dish.imageUrl} alt={dish.name} loading="lazy" />
                  </AspectRatio>
                  <Section variant="transparent" padding={3}>
                    <VStack gap={1}>
                      <HStack gap={2} justify="between" vAlign="start">
                        <Heading level={4} maxLines={1}>
                          {dish.name}
                        </Heading>
                        <Text
                          type="supporting"
                          weight="bold"
                          color="accent"
                          hasTabularNumbers
                        >
                          {formatLira(dish.price, dish.currency)}
                        </Text>
                      </HStack>
                      <Text type="supporting" color="secondary" maxLines={1}>
                        {dish.shortDescription}
                      </Text>
                    </VStack>
                  </Section>
                </ClickableCard>
              ))}
            </Carousel>
          </VStack>
        </Center>
      </Section>

      {/* BÖLÜM 3: İnteraktif "Mutfaktan Sofraya" Akışkan Dalga Tuvali */}
      <Section
        variant="transparent"
        dividers={["bottom"]}
        paddingInline={6}
        paddingBlock={10}
      >
        <Center axis="horizontal">
          <VStack gap={6} width="100%" maxWidth={1160}>
            <SectionHeader
              eyebrow="Etkileşimli Dönüşüm Sahnesi"
              title="Mutfaktaki Ateşten Sofradaki Sunuma"
              subtitle="Fare veya parmağınızla görsel üzerinde gezindiğinizde akışkan dalga merceğiyle mutfak hazırlığından bitmiş imza tabağa geçişi görebilirsiniz."
              action={
                <Button
                  variant="secondary"
                  label="Hızlı QR Menüyü Aç"
                  onClick={() => navigate("/qr-menu?masa=5")}
                />
              }
            />

            <KitchenToTableCanvas
              beforeImageUrl={KITCHEN_TO_TABLE_PAIR.beforeImageUrl}
              afterImageUrl={KITCHEN_TO_TABLE_PAIR.afterImageUrl}
              beforeLabel={KITCHEN_TO_TABLE_PAIR.beforeLabel}
              afterLabel={KITCHEN_TO_TABLE_PAIR.afterLabel}
              caption={KITCHEN_TO_TABLE_PAIR.caption}
            />
          </VStack>
        </Center>
      </Section>

      {/* BÖLÜM 4: Dikey İlerleme Çubuklu 4 Adımlı Hikaye / Süreç Sahnesi */}
      <Theme theme={themes[defaultThemeSlug]} mode="dark">
        <Section
          ref={processSectionRef}
          variant="section"
          dividers={["bottom"]}
          paddingInline={6}
          paddingBlock={10}
        >
          <Center axis="horizontal">
            <VStack gap={8} width="100%" maxWidth={1160}>
              <SectionHeader
                eyebrow="Dört Aşamalı Mutfak Zanaatı"
                title="Sabah Tedarikinden Sıcak Servis Anına"
                subtitle="Adımlara tıklayarak veya sayfayı kaydırarak mutfağımızın günlük hazırlık döngüsünü inceleyebilirsiniz."
              />

              <Grid columns={isDesktop ? 12 : 1} gap={8} align="start">
                {/* Sol Ray: İlerleme Dolum Çubuğu + 4 Adımlı Dikey Stepper */}
                <GridSpan columns={isDesktop ? 5 : 1}>
                  <Card padding={5}>
                    <VStack gap={4}>
                      <HStack gap={2} justify="between" vAlign="center">
                        <Text type="supporting" color="accent" weight="semibold">
                          SÜREÇ İLERLEMESİ
                        </Text>
                        <Text
                          type="supporting"
                          color="secondary"
                          hasTabularNumbers
                        >
                          Adım {activeProcessStep + 1} /{" "}
                          {KITCHEN_PROCESS_STEPS.length}
                        </Text>
                      </HStack>

                      <ProgressBar
                        label="Mutfak süreci adım ilerlemesi"
                        isLabelHidden
                        value={processProgressPct}
                        max={100}
                        variant="accent"
                      />

                      <Stepper
                        orientation="vertical"
                        indicatorPosition="on-track"
                        density="spacious"
                        activeStep={activeProcessStep}
                        onStepClick={setActiveProcessStep}
                        label="Mutfak hazırlık aşamaları"
                      >
                        {KITCHEN_PROCESS_STEPS.map((step, idx) => (
                          <Step
                            key={step.stepNumber}
                            step={idx}
                            label={step.title}
                            description={step.subtitle}
                          />
                        ))}
                      </Stepper>
                    </VStack>
                  </Card>
                </GridSpan>

                {/* Sağ Sahne: Seçili Adıma Özel Gerçekçi Fotoğraflı Sahne */}
                <GridSpan columns={isDesktop ? 7 : 1}>
                  <Card padding={0} elevation="med">
                    <AspectRatio ratio={16 / 10} fit="cover">
                      <img
                        src={currentProcess.imageUrl}
                        alt={currentProcess.imageAlt}
                      />
                    </AspectRatio>
                    <Section variant="transparent" padding={6}>
                      <VStack gap={3}>
                        <HStack
                          gap={2}
                          justify="between"
                          vAlign="center"
                          wrap="wrap"
                        >
                          <Text
                            type="supporting"
                            color="accent"
                            weight="semibold"
                          >
                            AŞAMA {currentProcess.stepNumber} ·{" "}
                            {currentProcess.durationOrTemp}
                          </Text>
                          <Badge label={currentProcess.subtitle} variant="info" />
                        </HStack>

                        <Heading level={2}>{currentProcess.title}</Heading>
                        <Text type="body" color="secondary">
                          {currentProcess.description}
                        </Text>

                        <HStack gap={2} wrap="wrap">
                          <Button
                            variant="secondary"
                            size="sm"
                            label="Önceki Aşama"
                            isDisabled={activeProcessStep === 0}
                            onClick={() =>
                              setActiveProcessStep((s) => Math.max(0, s - 1))
                            }
                          />
                          <Button
                            variant="primary"
                            size="sm"
                            label="Sonraki Aşama"
                            isDisabled={
                              activeProcessStep ===
                              KITCHEN_PROCESS_STEPS.length - 1
                            }
                            onClick={() =>
                              setActiveProcessStep((s) =>
                                Math.min(
                                  KITCHEN_PROCESS_STEPS.length - 1,
                                  s + 1
                                )
                              )
                            }
                          />
                        </HStack>
                      </VStack>
                    </Section>
                  </Card>
                </GridSpan>
              </Grid>
            </VStack>
          </Center>
        </Section>
      </Theme>

      {/* BÖLÜM 5: Filtrelenebilir Yatay Kaydırılabilir Müşteri Deneyimleri */}
      <Section
        variant="transparent"
        dividers={["bottom"]}
        paddingInline={6}
        paddingBlock={10}
      >
        <Center axis="horizontal">
          <VStack gap={6} width="100%" maxWidth={1160}>
            <SectionHeader
              eyebrow="Misafir Deneyimleri"
              title="Soframızdan Notlar"
              subtitle="Akşam yemeği, hafta sonu taş fırın kahvaltısı ve özel mahzen davetlerine dair misafir görüşleri."
            />

            <TabList
              value={reviewFilter}
              onChange={(val) =>
                setReviewFilter(val as "Tüm Yorumlar" | ReviewCategory)
              }
              overflow="auto"
              hasDivider
            >
              {REVIEW_TABS.map((tab) => (
                <Tab key={tab} value={tab} label={tab} />
              ))}
            </TabList>

            <Carousel gap={4} hasButtons hasEdgeFade hasSnap>
              {filteredReviews.map((review) => (
                <Card key={review.id} width={340} padding={5} elevation="low">
                  <VStack gap={4} justify="between" minHeight={210}>
                    <VStack gap={3}>
                      <HStack gap={2} justify="between" vAlign="center">
                        <Badge label={review.category} variant="neutral" />
                        <Text type="supporting" color="secondary">
                          {review.visitDate}
                        </Text>
                      </HStack>
                      <Text type="body">“{review.quote}”</Text>
                    </VStack>

                    <VStack gap={2}>
                      <Divider />
                      <HStack gap={2} vAlign="center">
                        <Avatar name={review.guestName} size="sm" />
                        <VStack gap={0}>
                          <Text type="label" weight="semibold">
                            {review.guestName}
                          </Text>
                          <Text type="supporting" color="secondary">
                            {review.guestTitle}
                          </Text>
                        </VStack>
                      </HStack>
                    </VStack>
                  </VStack>
                </Card>
              ))}
            </Carousel>
          </VStack>
        </Center>
      </Section>

      {/* BÖLÜM 6: Hızlı Rezervasyon, QR Menü ve Servis Saatleri Özeti */}
      <Section variant="muted" paddingInline={6} paddingBlock={10}>
        <Center axis="horizontal">
          <VStack width="100%" maxWidth={1160}>
            <Grid columns={isDesktop ? 12 : 1} gap={8} align="start">
              <GridSpan columns={isDesktop ? 6 : 1}>
                <VStack gap={4} hAlign="start" maxWidth={480}>
                  <Text type="supporting" color="accent" weight="semibold">
                    SOFRAMIZA DAVET
                  </Text>
                  <Heading level={2}>
                    Boğazkesen Caddesi No. 42, Karaköy
                  </Heading>
                  <Text type="body" color="secondary">
                    {RESTAURANT_BRAND.address}. {RESTAURANT_BRAND.valetInfo}
                  </Text>
                  <HStack gap={3} wrap="wrap">
                    <Button
                      variant="primary"
                      size="lg"
                      label="Masa Rezervasyonu"
                      onClick={() => navigate("/rezervasyon")}
                    />
                    <Button
                      variant="secondary"
                      size="lg"
                      label="Mobil QR Menüyü Deneyin"
                      onClick={() => navigate("/qr-menu?masa=5")}
                    />
                  </HStack>
                </VStack>
              </GridSpan>

              <GridSpan columns={isDesktop ? 6 : 1}>
                <Card padding={5}>
                  <VStack gap={3}>
                    <Text type="supporting" color="accent" weight="semibold">
                      HAFTALIK SERVİS SAATLERİ
                    </Text>
                    <List hasDividers density="balanced" edge="flush">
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
                              type="supporting"
                              weight="semibold"
                              hasTabularNumbers
                            >
                              {row.hours}
                            </Text>
                          }
                        />
                      ))}
                    </List>
                  </VStack>
                </Card>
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
