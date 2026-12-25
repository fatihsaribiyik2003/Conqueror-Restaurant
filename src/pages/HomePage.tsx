import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import { List, ListItem } from "@astryxdesign/core/List";
import { Overlay } from "@astryxdesign/core/Overlay";
import { Section } from "@astryxdesign/core/Section";
import { MediaTheme } from "@astryxdesign/core/theme";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { Award, Clock, Flame, MapPin, Phone, Sparkles } from "lucide-react";
import { DishCard, formatLira } from "@/components/DishCard";
import { DishDetailModal } from "@/components/DishDetailModal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  CHEF_PROFILE,
  MENU_DISHES,
  OPENING_HOURS,
  RESTAURANT_BRAND,
  TESTIMONIALS,
} from "@/data/restaurantData";
import type { DishItem } from "@/types/restaurant";

export function HomePage() {
  const navigate = useNavigate();
  const isWide = useMediaQuery("(min-width: 768px)");
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);

  const featuredDishes = MENU_DISHES.filter((d) => d.featuredOnHome);
  const chefRecommendations = MENU_DISHES.filter((d) =>
    Boolean(d.chefRecommendationNote)
  );

  return (
    <VStack gap={10} width="100%" paddingBlockEnd={8}>
      {/* 1. Tam Ekran / Sinematik Hero Alanı */}
      <Section variant="transparent" paddingInline={4} paddingBlockStart={4} paddingBlockEnd={0}>
        <Center axis="horizontal">
          <VStack width="100%" maxWidth={1160}>
            <Card padding={0} elevation="med">
              <Overlay
                scrim="dark"
                position="fill"
                align="end"
                content={
                  <MediaTheme mode="dark">
                    <VStack gap={4} width="100%" maxWidth={760} padding={6}>
                      <HStack gap={2} wrap="wrap" vAlign="center">
                        <Badge label="Karaköy • İstanbul" variant="yellow" />
                        <Badge label="Açık Meşe Ateşi & Mevsimsel Tadım" variant="neutral" />
                      </HStack>

                      <VStack gap={2}>
                        <Heading level={1} type="display-1" textWrap="balance">
                          {RESTAURANT_BRAND.slogan}
                        </Heading>
                        <Text type="large" textWrap="pretty">
                          {RESTAURANT_BRAND.heroSubheadline}
                        </Text>
                      </VStack>

                      <HStack gap={3} wrap="wrap" vAlign="center">
                        <Button
                          variant="primary"
                          size="lg"
                          label="Masa Rezervasyonu"
                          onClick={() => navigate("/rezervasyon")}
                        />
                        <Button
                          variant="secondary"
                          size="lg"
                          label="Menüyü Keşfedin"
                          onClick={() => navigate("/menu")}
                        />
                      </HStack>
                    </VStack>
                  </MediaTheme>
                }
              >
                <AspectRatio ratio={isWide ? 21 / 9 : 4 / 5} fit="cover">
                  <img
                    src={RESTAURANT_BRAND.heroImageUrl}
                    alt="Conqueror Istanbul akşam yemeği atmosferi ve imza sofra düzeni"
                  />
                </AspectRatio>
              </Overlay>
            </Card>
          </VStack>
        </Center>
      </Section>

      {/* 2. Restoran Tanıtımı ve Mutfak Felsefesi */}
      <Section variant="transparent" paddingInline={6} paddingBlock={4}>
        <Center axis="horizontal">
          <VStack gap={6} width="100%" maxWidth={1160}>
          <Grid columns={{ minWidth: 300, max: 2 }} gap={8} align="center">
            <VStack gap={4} hAlign="start">
              <SectionHeader
                eyebrow="Mutfak Felsefemiz"
                title={RESTAURANT_BRAND.introHeadline}
              />
              {RESTAURANT_BRAND.introParagraphs.map((paragraph, idx) => (
                <Text key={idx} type="body" color="secondary">
                  {paragraph}
                </Text>
              ))}

              <Grid columns={3} gap={3} width="100%">
                <Card variant="muted" padding={3}>
                  <VStack gap={0.5}>
                    <Heading level={3} color="accent">
                      42
                    </Heading>
                    <Text type="supporting" color="secondary">
                      Yerel Butik Üretici
                    </Text>
                  </VStack>
                </Card>
                <Card variant="muted" padding={3}>
                  <VStack gap={0.5}>
                    <Heading level={3} color="accent">
                      35 Gün
                    </Heading>
                    <Text type="supporting" color="secondary">
                      Tuz Odası Dry-Aged
                    </Text>
                  </VStack>
                </Card>
                <Card variant="muted" padding={3}>
                  <VStack gap={0.5}>
                    <Heading level={3} color="accent">
                      14 Saat
                    </Heading>
                    <Text type="supporting" color="secondary">
                      Ağır Ateş Pişirme
                    </Text>
                  </VStack>
                </Card>
              </Grid>

              <Button
                variant="secondary"
                label="Hikayemizi ve Ekibimizi Tanıyın"
                onClick={() => navigate("/hakkimizda")}
              />
            </VStack>

            <Card padding={0} elevation="med">
              <AspectRatio ratio={4 / 3} fit="cover">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85"
                  alt="Conqueror açık meşe ateşi mutfağında akşam servisi hazırlığı"
                  loading="lazy"
                />
              </AspectRatio>
            </Card>
          </Grid>
          </VStack>
        </Center>
      </Section>

      {/* 3. Öne Çıkan İmza Tabaklar */}
      <Section variant="transparent" paddingInline={6} paddingBlock={2}>
        <Center axis="horizontal">
          <VStack gap={6} width="100%" maxWidth={1160}>
          <SectionHeader
            eyebrow="İmza Seçki"
            title="Öne Çıkan Mevsim Tabakları"
            subtitle="Odun ateşinin karakterini Anadolu'nun coğrafi işaretli ürünleriyle buluşturan en sevilen reçetelerimiz."
            action={
              <Button
                variant="secondary"
                label="Tüm Menüyü İncele"
                onClick={() => navigate("/menu")}
              />
            }
          />

          <Grid columns={{ minWidth: 260, max: 4 }} gap={4}>
            {featuredDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onSelect={(d) => setSelectedDish(d)}
              />
            ))}
          </Grid>
          </VStack>
        </Center>
      </Section>

      {/* 4. Baş Şefin Tavsiyeleri */}
      <Section variant="transparent" paddingInline={6} paddingBlock={2}>
        <Center axis="horizontal">
          <VStack width="100%" maxWidth={1160}>
            <Card padding={6}>
            <VStack gap={5}>
              <SectionHeader
                eyebrow={`Baş Şefin Seçkisi • ${CHEF_PROFILE.name}`}
                title="Akşam Tadımında Kaçırılmaması Gerekenler"
                subtitle="Şef Kerem Soylu'nun bu haftaki taze deniz ve kara mahsullerinden önerdiği özel üçlü."
              />

              <Divider />

              <List hasDividers density="spacious" edge="flush">
                {chefRecommendations.map((dish) => (
                  <ListItem
                    key={dish.id}
                    itemKey={dish.id}
                    align="start"
                    startContent={
                      <Icon icon={Sparkles} size="md" color="accent" />
                    }
                    label={
                      <HStack gap={2} vAlign="center" wrap="wrap">
                        <Text type="large" weight="bold">
                          {dish.name}
                        </Text>
                        <Badge label="Şefin Tavsiyesi" variant="yellow" />
                      </HStack>
                    }
                    description={
                      <VStack gap={1}>
                        <Text type="body" color="secondary">
                          {dish.chefRecommendationNote}
                        </Text>
                        <Text type="supporting" color="accent" weight="medium">
                          Porsiyon ve içerik detaylarını görmek için dokunun →
                        </Text>
                      </VStack>
                    }
                    endContent={
                      <Text
                        type="large"
                        weight="bold"
                        color="accent"
                        hasTabularNumbers
                      >
                        {formatLira(dish.price, dish.currency)}
                      </Text>
                    }
                    onClick={() => setSelectedDish(dish)}
                  />
                ))}
              </List>
            </VStack>
            </Card>
          </VStack>
        </Center>
      </Section>

      {/* 5. Misafir Deneyimleri (Testimonials) */}
      <Section variant="transparent" paddingInline={6} paddingBlock={2}>
        <Center axis="horizontal">
          <VStack gap={6} width="100%" maxWidth={1160}>
          <SectionHeader
            eyebrow="Misafir Yorumları"
            title="Soframıza Konuk Olanların Gözünden"
            subtitle="Gastronomi yazarları ve müdavimlerimizin Conqueror deneyimine dair notları."
            align="center"
          />

          <Grid columns={{ minWidth: 280, max: 3 }} gap={4}>
            {TESTIMONIALS.map((review) => (
              <Card key={review.id} padding={5} elevation="low">
                <VStack gap={4} justify="between" height="100%">
                  <VStack gap={3}>
                    <HStack gap={2} justify="between" vAlign="center">
                      <Badge label={review.visitContext} variant="neutral" />
                      <Icon icon={Award} size="sm" color="accent" />
                    </HStack>
                    <Text type="body">“{review.quote}”</Text>
                  </VStack>

                  <HStack gap={3} vAlign="center">
                    <Avatar name={review.guestName} size="md" />
                    <VStack gap={0}>
                      <Text type="label" weight="bold">
                        {review.guestName}
                      </Text>
                      <Text type="supporting" color="secondary">
                        {review.guestTitle}
                      </Text>
                    </VStack>
                  </HStack>
                </VStack>
              </Card>
            ))}
          </Grid>
          </VStack>
        </Center>
      </Section>

      {/* 6. Konum ve Servis Saatleri Özeti */}
      <Section variant="transparent" paddingInline={6} paddingBlock={2}>
        <Center axis="horizontal">
          <VStack width="100%" maxWidth={1160}>
          <Card padding={6} elevation="low">
            <Grid columns={{ minWidth: 280, max: 2 }} gap={8} align="start">
              <VStack gap={4}>
                <SectionHeader
                  eyebrow="Ziyaret Bilgileri"
                  title="Konum & İletişim"
                  subtitle={RESTAURANT_BRAND.district}
                />

                <List density="balanced" edge="flush">
                  <ListItem
                    itemKey="addr"
                    startContent={<Icon icon={MapPin} size="sm" color="accent" />}
                    label="Adres"
                    description={
                      <Text type="supporting" color="secondary">
                        {RESTAURANT_BRAND.address}
                      </Text>
                    }
                  />
                  <ListItem
                    itemKey="phone"
                    startContent={<Icon icon={Phone} size="sm" color="accent" />}
                    label="Rezervasyon Hattı"
                    description={
                      <Text type="supporting" color="secondary">
                        {RESTAURANT_BRAND.phone}
                      </Text>
                    }
                  />
                  <ListItem
                    itemKey="valet"
                    startContent={<Icon icon={Flame} size="sm" color="accent" />}
                    label="Vale & Kıyafet Kodu"
                    description={
                      <Text type="supporting" color="secondary">
                        {RESTAURANT_BRAND.dressCode} • {RESTAURANT_BRAND.valetInfo}
                      </Text>
                    }
                  />
                </List>

                <HStack gap={3} wrap="wrap">
                  <Button
                    variant="primary"
                    size="lg"
                    label="Online Masa Ayırtın"
                    onClick={() => navigate("/rezervasyon")}
                  />
                  <Button
                    variant="secondary"
                    size="lg"
                    label="Harita & İletişim"
                    onClick={() => navigate("/iletisim")}
                  />
                </HStack>
              </VStack>

              <VStack gap={3}>
                <HStack gap={2} vAlign="center">
                  <Icon icon={Clock} size="sm" color="accent" />
                  <Heading level={3}>Haftalık Servis Saatleri</Heading>
                </HStack>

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
                        <Badge
                          label={row.hours}
                          variant={row.hours === "Kapalı" ? "neutral" : "yellow"}
                        />
                      }
                    />
                  ))}
                </List>
              </VStack>
            </Grid>
          </Card>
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
