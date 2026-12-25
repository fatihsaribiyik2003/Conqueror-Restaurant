import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import { Lightbox } from "@astryxdesign/core/Lightbox";
import { List, ListItem } from "@astryxdesign/core/List";
import { Section } from "@astryxdesign/core/Section";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { CheckCircle2, Flame } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ATMOSPHERE_PILLARS,
  CHEF_PROFILE,
  GALLERY_PHOTOS,
  RESTAURANT_BRAND,
} from "@/data/restaurantData";

const GALLERY_TABS = ["Tümü", "Mekan", "Mutfak", "Gastronomi", "Atmosfer", "Bar"];

export function AboutPage() {
  const navigate = useNavigate();
  const [galleryCategory, setGalleryCategory] = useState<string>("Tümü");
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);

  const filteredGallery = useMemo(() => {
    if (galleryCategory === "Tümü") {
      return GALLERY_PHOTOS;
    }
    return GALLERY_PHOTOS.filter((photo) => photo.category === galleryCategory);
  }, [galleryCategory]);

  const lightboxMedia = useMemo(
    () =>
      filteredGallery.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        caption: `${photo.title} — ${photo.caption}`,
      })),
    [filteredGallery]
  );

  return (
    <Section variant="transparent" paddingInline={6} paddingBlock={6}>
      <Center axis="horizontal">
        <VStack gap={10} width="100%" maxWidth={1160}>
        {/* 1. Restoran Hikayesi */}
        <Grid columns={{ minWidth: 300, max: 2 }} gap={8} align="center">
          <VStack gap={4} hAlign="start">
            <SectionHeader
              eyebrow="Hikayemiz • Karaköy"
              title="Tarihi Bir Taş Hanın İçinde Ateşin ve Toprağın Hikayesi"
              level={1}
            />
            <Text type="body" color="secondary">
              Conqueror Istanbul, Boğazkesen Caddesi üzerindeki 1890 yapımı eski bir
              deniz ticareti hanının aslına sadık kalınarak restore edilmesiyle
              hayat buldu. Yüksek tuğla tonozlar ve döküm sütunlar korunurken,
              mekanın kalbine özel yapım meşe ve zeytin odunu ızgaramız
              yerleştirildi.
            </Text>
            <Text type="body" color="secondary">
              Amacımız ne gelenekseli dondurmak ne de köksüz bir modernlik
              sunmak; Anadolu&apos;nun bereketli mikro-iklimlerinden gelen her
              malzemeyi, Londra ve Paris&apos;in çağdaş mutfak disipliniyle en
              saf ve derin lezzetine ulaştırmaktır.
            </Text>
            <HStack gap={3} wrap="wrap">
              <Button
                variant="primary"
                label="Soframızda Yerinizi Ayırtın"
                onClick={() => navigate("/rezervasyon")}
              />
              <Button
                variant="secondary"
                label="Mevsim Menüsünü İnceleyin"
                onClick={() => navigate("/menu")}
              />
            </HStack>
          </VStack>

          <Card padding={0} elevation="med">
            <AspectRatio ratio={4 / 3} fit="cover">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85"
                alt="Conqueror Istanbul tarihi taş kemerli ana yemek salonu"
              />
            </AspectRatio>
          </Card>
        </Grid>

        <Divider />

        {/* 2. Baş Şef Tanıtımı */}
        <Section variant="muted" padding={6}>
          <Grid columns={{ minWidth: 280, max: 2 }} gap={8} align="center">
            <Card padding={0} elevation="med">
              <AspectRatio ratio={4 / 4} fit="cover">
                <img
                  src={CHEF_PROFILE.portraitUrl}
                  alt={CHEF_PROFILE.name}
                  loading="lazy"
                />
              </AspectRatio>
            </Card>

            <VStack gap={4} hAlign="start">
              <SectionHeader
                eyebrow={CHEF_PROFILE.role}
                title={CHEF_PROFILE.name}
              />

              <Card variant="default" padding={4}>
                <Text type="large" weight="medium">
                  “{CHEF_PROFILE.quote}”
                </Text>
              </Card>

              {CHEF_PROFILE.biography.map((para, idx) => (
                <Text key={idx} type="body" color="secondary">
                  {para}
                </Text>
              ))}

              <List density="compact" edge="flush">
                {CHEF_PROFILE.credentials.map((cred, idx) => (
                  <ListItem
                    key={idx}
                    itemKey={`cred-${idx}`}
                    startContent={
                      <Icon icon={CheckCircle2} size="sm" color="accent" />
                    }
                    label={cred}
                  />
                ))}
              </List>
            </VStack>
          </Grid>
        </Section>

        {/* 3. Restoran Atmosferi */}
        <VStack gap={6}>
          <SectionHeader
            eyebrow="Mekan & Deneyim"
            title="Üç Farklı Atmosfer, Tek Bir Misafirperverlik Ruhu"
            subtitle={`${RESTAURANT_BRAND.name} çatısı altında her biri farklı bir akşam kurgusuna eşlik eden üç özel alanımız bulunuyor.`}
          />

          <Grid columns={{ minWidth: 280, max: 3 }} gap={4}>
            {ATMOSPHERE_PILLARS.map((pillar) => (
              <Card key={pillar.id} padding={5} elevation="low">
                <VStack gap={3}>
                  <HStack gap={2} vAlign="center">
                    <Icon icon={Flame} size="md" color="accent" />
                    <Badge label={pillar.subtitle} variant="neutral" />
                  </HStack>
                  <Heading level={3}>{pillar.title}</Heading>
                  <Text type="body" color="secondary">
                    {pillar.description}
                  </Text>
                </VStack>
              </Card>
            ))}
          </Grid>
        </VStack>

        <Divider />

        {/* 4. Etkileşimli Fotoğraf Galerisi (Astryx Lightbox ile Tam Ekran & Yakınlaştırma) */}
        <VStack gap={5}>
          <SectionHeader
            eyebrow="Görsel Seçki"
            title="Mekan, Ateş ve Tabak Galerisi"
            subtitle="Fotoğrafları tam ekran incelemek ve yakınlaştırmak için herhangi bir kareye dokunabilirsiniz."
          />

          <TabList
            value={galleryCategory}
            onChange={(val) => {
              setGalleryCategory(val);
              setLightboxIndex(0);
            }}
            overflow="auto"
            hasDivider
          >
            {GALLERY_TABS.map((tab) => (
              <Tab key={tab} value={tab} label={tab} />
            ))}
          </TabList>

          <Grid columns={{ minWidth: 280, max: 3 }} gap={4}>
            {filteredGallery.map((photo, index) => (
              <ClickableCard
                key={photo.id}
                label={`${photo.title} fotoğrafını tam ekran büyüt`}
                padding={0}
                elevation="low"
                onClick={() => {
                  setLightboxIndex(index);
                  setLightboxOpen(true);
                }}
              >
                <AspectRatio ratio={4 / 3} fit="cover">
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                </AspectRatio>
                <Section variant="transparent" padding={3}>
                  <VStack gap={1}>
                    <HStack gap={2} justify="between" vAlign="center">
                      <Heading level={4}>{photo.title}</Heading>
                      <Badge label={photo.category} variant="neutral" />
                    </HStack>
                    <Text type="supporting" color="secondary" maxLines={2}>
                      {photo.caption}
                    </Text>
                  </VStack>
                </Section>
              </ClickableCard>
            ))}
          </Grid>
        </VStack>
        </VStack>
      </Center>

      <Lightbox
        isOpen={lightboxOpen}
        onOpenChange={setLightboxOpen}
        media={lightboxMedia}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        hasZoom
      />
    </Section>
  );
}
