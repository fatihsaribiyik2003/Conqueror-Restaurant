import { type FormEvent, useState } from "react";
import { Badge } from "@astryxdesign/core/Badge";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { Divider } from "@astryxdesign/core/Divider";
import { FormLayout } from "@astryxdesign/core/FormLayout";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import { List, ListItem } from "@astryxdesign/core/List";
import { Section } from "@astryxdesign/core/Section";
import { Selector } from "@astryxdesign/core/Selector";
import { Text } from "@astryxdesign/core/Text";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { VStack } from "@astryxdesign/core/VStack";
import { Clock, Compass, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import {
  CONTACT_TOPICS,
  OPENING_HOURS,
  RESTAURANT_BRAND,
} from "@/data/restaurantData";
import { submitContactInquiry } from "@/services/restaurantService";
import type { ContactSubmissionResult } from "@/types/restaurant";

interface ContactErrors {
  fullName?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export function ContactPage() {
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
      errs.fullName = "Lütfen adınızı ve soyadınızı giriniz.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      errs.email = "Lütfen geçerli bir e-posta adresi giriniz.";
    }
    if (!topic) {
      errs.topic = "Lütfen mesaj konusunu seçiniz.";
    }
    if (message.trim().length < 12) {
      errs.message = "Lütfen en az birkaç kelimelik detaylı bir mesaj yazınız.";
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
      const result = await submitContactInquiry({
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
          : "Mesaj gönderilirken bir hata oluştu."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Section variant="transparent" paddingInline={6} paddingBlock={6}>
      <Center axis="horizontal">
        <VStack gap={8} width="100%" maxWidth={1160}>
        <SectionHeader
          eyebrow="İletişim & Ulaşım"
          title="Bize Ulaşın"
          subtitle="Özel davetler, kurumsal akşam yemekleri, basın talepleri veya menümüz hakkındaki sorularınız için misafir ilişkileri ekibimiz yanınızda."
          level={1}
        />

        <Grid columns={{ minWidth: 300, max: 2 }} gap={8} align="start">
          {/* Sol Sütun: Adres, Telefon, Google Maps Yer Tutucu ve Çalışma Saatleri */}
          <VStack gap={6}>
            <Card padding={5} elevation="low">
              <VStack gap={4}>
                <Heading level={2}>Adres ve Doğrudan İletişim</Heading>

                <List hasDividers density="spacious" edge="flush">
                  <ListItem
                    itemKey="contact-address"
                    align="start"
                    startContent={
                      <Icon icon={MapPin} size="sm" color="accent" />
                    }
                    label="Restoran Adresi"
                    description={
                      <Text type="supporting" color="secondary">
                        {RESTAURANT_BRAND.address}
                      </Text>
                    }
                  />
                  <ListItem
                    itemKey="contact-phone"
                    align="start"
                    startContent={
                      <Icon icon={Phone} size="sm" color="accent" />
                    }
                    label="Telefon & Rezervasyon Masası"
                    description={
                      <Text type="supporting" color="secondary">
                        {RESTAURANT_BRAND.phone}
                      </Text>
                    }
                  />
                  <ListItem
                    itemKey="contact-email"
                    align="start"
                    startContent={<Icon icon={Mail} size="sm" color="accent" />}
                    label="E-posta"
                    description={
                      <Text type="supporting" color="secondary">
                        {RESTAURANT_BRAND.email}
                      </Text>
                    }
                  />
                  <ListItem
                    itemKey="contact-transport"
                    align="start"
                    startContent={
                      <Icon icon={Compass} size="sm" color="accent" />
                    }
                    label="Ulaşım ve Vale"
                    description={
                      <Text type="supporting" color="secondary">
                        {RESTAURANT_BRAND.coordinatesLabel}.{" "}
                        {RESTAURANT_BRAND.valetInfo}
                      </Text>
                    }
                  />
                </List>
              </VStack>
            </Card>

            {/* Google Maps Entegrasyon Alanı */}
            <Card variant="muted" padding={6}>
              <Center>
                <VStack gap={3} hAlign="center" maxWidth={440}>
                  <Icon icon={Navigation} size="lg" color="accent" />
                  <Badge
                    label="Google Maps Konum Entegrasyonu"
                    variant="yellow"
                  />
                  <Heading level={3} justify="center">
                    Karaköy • Boğazkesen Caddesi No: 42
                  </Heading>
                  <Text type="supporting" color="secondary" justify="center">
                    {RESTAURANT_BRAND.coordinatesLabel}. Canlı gömülü harita
                    çerçevesi için VITE_GOOGLE_MAPS_EMBED_KEY tanımlanabilir veya
                    doğrudan Google Haritalar üzerinden rota başlatabilirsiniz.
                  </Text>
                  <Button
                    variant="secondary"
                    label="Google Haritalar'da Yol Tarifi Aç"
                    href={RESTAURANT_BRAND.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                </VStack>
              </Center>
            </Card>

            {/* Servis Saatleri */}
            <Card padding={5} elevation="low">
              <VStack gap={3}>
                <HStack gap={2} vAlign="center">
                  <Icon icon={Clock} size="sm" color="accent" />
                  <Heading level={3}>Çalışma ve Servis Saatleri</Heading>
                </HStack>

                <List hasDividers density="balanced" edge="flush">
                  {OPENING_HOURS.map((row) => (
                    <ListItem
                      key={row.id}
                      itemKey={`hrs-${row.id}`}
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
            </Card>
          </VStack>

          {/* Sağ Sütun: Doğrulamalı İletişim Formu */}
          <Card padding={6} elevation="low">
            <form onSubmit={handleSubmit} noValidate>
              <FormLayout defaultOptionality="required">
                <VStack gap={5}>
                  <VStack gap={1}>
                    <Heading level={2}>İletişim Formu</Heading>
                    <Text type="supporting" color="secondary">
                      Mesajlarınız misafir ilişkileri ekibimiz tarafından aynı
                      iş günü içerisinde yanıtlanır.
                    </Text>
                  </VStack>

                  {submission && (
                    <Banner
                      status="success"
                      title={`Mesajınız Alındı (Kayıt No: ${submission.ticketId})`}
                      description={
                        submission.isMockMode
                          ? "Önizleme modunda doğrulandı. Canlı e-posta/CRM iletimi için VITE_API_BASE_URL ortam değişkenini POST /api/contact ucuna bağlayabilirsiniz."
                          : "Ekibimiz en kısa sürede sizinle iletişime geçecektir."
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
                    label="Adınız ve Soyadınız"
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
                      label="E-posta Adresiniz"
                      placeholder="adiniz@eposta.com"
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
                      label="Telefon Numaranız"
                      isOptional
                      placeholder="05XX XXX XX XX"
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
                    placeholder="Etkinlik tarihi, tahmini kişi sayısı veya sorunuzu detaylandırabilirsiniz..."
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

                  <Divider />

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    width="100%"
                    isLoading={isSending}
                    label="Mesajı Gönder"
                  />
                </VStack>
              </FormLayout>
            </form>
          </Card>
        </Grid>
        </VStack>
      </Center>
    </Section>
  );
}
