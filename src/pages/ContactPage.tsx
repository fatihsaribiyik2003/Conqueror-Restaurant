import { type FormEvent, useState } from "react";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { Divider } from "@astryxdesign/core/Divider";
import { FormLayout } from "@astryxdesign/core/FormLayout";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import { Section } from "@astryxdesign/core/Section";
import { Selector } from "@astryxdesign/core/Selector";
import { Text } from "@astryxdesign/core/Text";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { VStack } from "@astryxdesign/core/VStack";
import { SectionHeader } from "@/components/SectionHeader";
import {
  CONTACT_TOPICS,
  OPENING_HOURS,
  RESTAURANT_BRAND,
} from "@/data/restaurantData";
import { useRestaurantStore } from "@/services/restaurantStore";
import type { ContactSubmissionResult } from "@/types/restaurant";

interface ContactErrors {
  fullName?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export function ContactPage() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const { createContact } = useRestaurantStore();

  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [topic, setTopic] = useState<string>(CONTACT_TOPICS[0].value);
  const [message, setMessage] = useState<string>("");

  const [attempted, setAttempted] = useState<boolean>(false);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [submission, setSubmission] =
    useState<ContactSubmissionResult | null>(null);

  const validate = (): ContactErrors => {
    const errs: ContactErrors = {};
    if (fullName.trim().length < 3) {
      errs.fullName = "Ad ve soyad bilgisi gereklidir.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      errs.email = "Geçerli bir e-posta adresi giriniz.";
    }
    if (!topic) {
      errs.topic = "Konu seçiniz.";
    }
    if (message.trim().length < 12) {
      errs.message = "Lütfen talebinizi kısaca detaylandırınız.";
    }
    return errs;
  };

  const errors = attempted ? validate() : {};

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);
    setSendError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSending(true);
    try {
      const result = await createContact({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        topic,
        message: message.trim(),
      });
      setSubmission(result);
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setAttempted(false);
    } catch (err) {
      setSendError(
        err instanceof Error
          ? err.message
          : "İleti gönderilirken bir sorun oluştu."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Section variant="transparent" paddingInline={6} paddingBlock={8}>
      <Center axis="horizontal">
        <VStack gap={8} width="100%" maxWidth={1160}>
          <SectionHeader
            eyebrow="Ulaşım & Yazışma"
            title="İletişim"
            subtitle="Özel mahzen odası davetleri, basın talepleri ve ulaşım bilgileri."
            level={1}
          />

          <Grid columns={isDesktop ? 12 : 1} gap={8} align="start">
            {/* Sol 5 Sütun: Çerçevesiz Tipografik Adres, Saatler ve Harita Alanı */}
            <GridSpan columns={isDesktop ? 5 : 1}>
              <VStack gap={6}>
                <VStack gap={2}>
                  <Text type="supporting" color="accent" weight="semibold">
                    ADRES &amp; TELEFON
                  </Text>
                  <Heading level={3}>Boğazkesen Cad. No. 42</Heading>
                  <Text type="body" color="secondary">
                    {RESTAURANT_BRAND.address}
                  </Text>
                  <Text type="body" weight="medium" hasTabularNumbers>
                    {RESTAURANT_BRAND.phone}
                  </Text>
                  <Text type="supporting" color="secondary">
                    {RESTAURANT_BRAND.email}
                  </Text>
                </VStack>

                <Divider />

                {/* Google Maps Yer Tutucu Alanı */}
                <Section variant="muted" padding={5}>
                  <VStack gap={2} hAlign="start">
                    <Text type="supporting" color="accent" weight="semibold">
                      HARİTA &amp; KONUM
                    </Text>
                    <Text type="supporting" color="secondary" hasTabularNumbers>
                      {RESTAURANT_BRAND.coordinatesLabel}
                    </Text>
                    <Text type="supporting" color="secondary">
                      {RESTAURANT_BRAND.valetInfo} Gömülü canlı harita katmanı
                      için VITE_GOOGLE_MAPS_EMBED_KEY yapılandırılabilir.
                    </Text>
                    <Button
                      variant="secondary"
                      size="sm"
                      label="Google Haritalar'da Aç"
                      href={RESTAURANT_BRAND.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  </VStack>
                </Section>

                <Divider />

                <VStack gap={3}>
                  <Text type="supporting" color="accent" weight="semibold">
                    HAFTALIK SAATLER
                  </Text>
                  <VStack gap={2}>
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
                </VStack>
              </VStack>
            </GridSpan>

            {/* Sağ 7 Sütun: Doğrulamalı İletişim Formu */}
            <GridSpan columns={isDesktop ? 7 : 1}>
              <Card padding={6}>
                <form onSubmit={handleSubmit} noValidate>
                  <FormLayout defaultOptionality="required">
                    <VStack gap={5}>
                      <Heading level={2}>Mesaj Gönderin</Heading>

                      {submission && (
                        <Banner
                          status="success"
                          title={`İletiniz Kaydedildi (${submission.ticketId})`}
                          description={
                            submission.isMockMode
                              ? "Önizleme modunda doğrulandı. Canlı e-posta iletimi için VITE_API_BASE_URL değişkenini POST /api/contact servisine bağlayınız."
                              : "Misafir ilişkileri ekibimiz aynı gün içinde dönüş yapacaktır."
                          }
                          collapsible={false}
                        />
                      )}

                      {sendError && (
                        <Banner
                          status="error"
                          title="Gönderim Hatası"
                          description={sendError}
                          collapsible={false}
                        />
                      )}

                      <TextInput
                        label="Ad Soyad"
                        placeholder="Adınız Soyadınız"
                        autoComplete="name"
                        value={fullName}
                        onChange={setFullName}
                        width="100%"
                        status={
                          errors.fullName
                            ? { type: "error", message: errors.fullName }
                            : undefined
                        }
                      />

                      <Grid columns={{ minWidth: 200, max: 2 }} gap={4}>
                        <TextInput
                          type="email"
                          label="E-posta"
                          placeholder="adiniz@ornek.com"
                          autoComplete="email"
                          value={email}
                          onChange={setEmail}
                          width="100%"
                          status={
                            errors.email
                              ? { type: "error", message: errors.email }
                              : undefined
                          }
                        />

                        <TextInput
                          type="tel"
                          inputMode="tel"
                          label="Telefon"
                          isOptional
                          placeholder="0532 000 00 00"
                          autoComplete="tel"
                          value={phone}
                          onChange={setPhone}
                          width="100%"
                        />
                      </Grid>

                      <Selector
                        label="Konu"
                        placeholder="Konu seçiniz"
                        options={CONTACT_TOPICS}
                        value={topic || undefined}
                        onChange={(val) => setTopic(val ?? "")}
                        width="100%"
                        status={
                          errors.topic
                            ? { type: "error", message: errors.topic }
                            : undefined
                        }
                      />

                      <TextArea
                        label="Mesajınız"
                        placeholder="Davet tarihi, tahmini kişi sayısı veya sorunuzu yazabilirsiniz..."
                        rows={5}
                        maxLength={600}
                        value={message}
                        onChange={setMessage}
                        width="100%"
                        status={
                          errors.message
                            ? { type: "error", message: errors.message }
                            : undefined
                        }
                      />

                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        width="100%"
                        isLoading={isSending}
                        label="Gönder"
                      />
                    </VStack>
                  </FormLayout>
                </form>
              </Card>
            </GridSpan>
          </Grid>
        </VStack>
      </Center>
    </Section>
  );
}
