import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Button } from "@astryxdesign/core/Button";
import { Center } from "@astryxdesign/core/Center";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import { Lightbox } from "@astryxdesign/core/Lightbox";
import { Section } from "@astryxdesign/core/Section";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ATMOSPHERE_PILLARS,
  CHEF_PROFILE,
  GALLERY_PHOTOS,
} from "@/data/restaurantData";

const GALLERY_TABS = ["Tümü", "Mekan", "Mutfak", "Tabaklar"];

export function AboutPage() {
  const navigate = useNavigate();
  const isDesktop = useMediaQuery("(min-width: 900px)");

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
    <VStack gap={0} width="100%">
      {/* 1. Mimari Miras & Restoran Hikayesi (5:7 Asimetrik Giriş) */}
      <Section variant="transparent" paddingInline={6} paddingBlock={10}>
        <Center axis="horizontal">
          <VStack width="100%" maxWidth={1160}>
            <Grid columns={isDesktop ? 12 : 1} gap={8} align="start">
              <GridSpan columns={isDesktop ? 5 : 1}>
                <VStack gap={4} hAlign="start">
                  <SectionHeader
                    eyebrow="Boğazkesen No. 42 · Mimari & Mutfak"
                    title="1890 Yapımı Bir Liman Hanının İkinci Yüzyılı"
                    level={1}
                  />
                  <Text type="body" color="secondary">
                    Conqueror, Karaköy liman ticaretinin kalbinde yer alan
                    yüksek tavanlı bir taş yapının iki yıl süren sakin bir
                    restorasyonla mutfağa dönüştürülmesiyle açıldı. Horasan
                    harçlı tuğla tonozlar ve döküm sütunlar olduğu gibi
                    korunurken, mekanın merkezine özel döküm akmeşe ızgarası
                    yerleştirildi.
                  </Text>
                  <Text type="body" color="secondary">
                    Gösterişli tabak kurguları yerine; mevsiminde toplanmış
                    Anadolu ürününün, doğru ısıdaki kor ateş ve doğal
                    fermantasyon soslarıyla buluştuğu yalın bir masa dili
                    kuruyoruz.
                  </Text>
                  <HStack gap={3} wrap="wrap">
                    <Button
                      variant="primary"
                      label="Masa Ayırtın"
                      onClick={() => navigate("/rezervasyon")}
                    />
                    <Button
                      variant="secondary"
                      label="Menüyü İnceleyin"
                      onClick={() => navigate("/menu")}
                    />
                  </HStack>
                </VStack>
              </GridSpan>

              <GridSpan columns={isDesktop ? 7 : 1}>
                <VStack gap={2}>
                  <AspectRatio ratio={3 / 2} fit="cover">
                    <img
                      src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85"
                      alt="Conqueror Karaköy taş tonozlu ana salon"
                    />
                  </AspectRatio>
                  <Text type="supporting" color="secondary">
                    Tuğla tonozlu ana yemek salonu, akşam servisi öncesi
                  </Text>
                </VStack>
              </GridSpan>
            </Grid>
          </VStack>
        </Center>
      </Section>

      {/* 2. Baş Şef Profili (4:8 Dergi Portresi — İç İçe Kart ve Onay İkonları Yok) */}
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
                <VStack gap={2}>
                  <AspectRatio ratio={4 / 5} fit="cover">
                    <img
                      src={CHEF_PROFILE.portraitUrl}
                      alt={CHEF_PROFILE.name}
                      loading="lazy"
                    />
                  </AspectRatio>
                  <Text type="supporting" weight="semibold">
                    {CHEF_PROFILE.name}
                  </Text>
                  <Text type="supporting" color="secondary">
                    {CHEF_PROFILE.role}
                  </Text>
                </VStack>
              </GridSpan>

              <GridSpan columns={isDesktop ? 8 : 1}>
                <VStack gap={5} maxWidth={660}>
                  <Text type="supporting" color="accent" weight="semibold">
                    MUTFAK EKİBİ &amp; BAŞ ŞEF
                  </Text>

                  <Heading level={2} textWrap="pretty">
                    “{CHEF_PROFILE.quote}”
                  </Heading>

                  <Divider />

                  {CHEF_PROFILE.biography.map((para, idx) => (
                    <Text key={idx} type="body" color="secondary">
                      {para}
                    </Text>
                  ))}

                  <Divider />

                  <VStack gap={1.5}>
                    {CHEF_PROFILE.credentials.map((cred, idx) => (
                      <Text key={idx} type="supporting" weight="medium">
                        {cred}
                      </Text>
                    ))}
                  </VStack>
                </VStack>
              </GridSpan>
            </Grid>
          </VStack>
        </Center>
      </Section>

      {/* 3. Mekan Kurgusu (Numaralı Mimari Dizin — 3 Eş Kart Kutusu Yerine) */}
      <Section variant="transparent" paddingInline={6} paddingBlock={10}>
        <Center axis="horizontal">
          <VStack gap={8} width="100%" maxWidth={1160}>
            <SectionHeader
              eyebrow="Mimari Bölümler"
              title="Han İçinde Üç Ayrı Sofra Düzeni"
            />

            <VStack gap={6}>
              {ATMOSPHERE_PILLARS.map((pillar, index) => (
                <VStack key={pillar.id} gap={6}>
                  <Divider />
                  <Grid columns={isDesktop ? 12 : 1} gap={6} align="start">
                    <GridSpan columns={isDesktop ? 4 : 1}>
                      <VStack gap={1}>
                        <Text
                          type="supporting"
                          color="accent"
                          weight="semibold"
                          hasTabularNumbers
                        >
                          0{index + 1} — {pillar.subtitle}
                        </Text>
                        <Heading level={3}>{pillar.title}</Heading>
                      </VStack>
                    </GridSpan>

                    <GridSpan columns={isDesktop ? 8 : 1}>
                      <Text type="body" color="secondary">
                        {pillar.description}
                      </Text>
                    </GridSpan>
                  </Grid>
                </VStack>
              ))}
            </VStack>
          </VStack>
        </Center>
      </Section>

      {/* 4. Fotoğraf Arşivi (Çerçevesiz Katalog Baskısı + Tam Ekran Lightbox) */}
      <Section
        variant="transparent"
        dividers={["top"]}
        paddingInline={6}
        paddingBlock={10}
      >
        <Center axis="horizontal">
          <VStack gap={6} width="100%" maxWidth={1160}>
            <SectionHeader
              eyebrow="Görsel Arşiv"
              title="Salon, Ocak ve Tabaklar"
              subtitle="Tam ekran incelemek için herhangi bir fotoğrafa dokunabilirsiniz."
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

            <Grid columns={{ minWidth: 300, max: 3 }} gap={6}>
              {filteredGallery.map((photo, index) => (
                <ClickableCard
                  key={photo.id}
                  variant="transparent"
                  padding={0}
                  elevation="none"
                  label={`${photo.title} fotoğrafını büyüt`}
                  onClick={() => {
                    setLightboxIndex(index);
                    setLightboxOpen(true);
                  }}
                >
                  <VStack gap={2}>
                    <AspectRatio ratio={3 / 2} fit="cover">
                      <img src={photo.src} alt={photo.alt} loading="lazy" />
                    </AspectRatio>
                    <HStack gap={2} justify="between" vAlign="start">
                      <Text type="body" weight="medium">
                        {photo.title}
                      </Text>
                      <Text
                        type="supporting"
                        color="secondary"
                        hasTabularNumbers
                      >
                        0{index + 1}
                      </Text>
                    </HStack>
                    <Text type="supporting" color="secondary">
                      {photo.caption}
                    </Text>
                  </VStack>
                </ClickableCard>
              ))}
            </Grid>
          </VStack>
        </Center>
      </Section>

      <Lightbox
        isOpen={lightboxOpen}
        onOpenChange={setLightboxOpen}
        media={lightboxMedia}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        hasZoom
      />
    </VStack>
  );
}
