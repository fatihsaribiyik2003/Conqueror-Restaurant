import { type FormEvent, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@astryxdesign/core/Badge";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { DateInput, type DateInputProps } from "@astryxdesign/core/DateInput";
import { Divider } from "@astryxdesign/core/Divider";
import { FormLayout } from "@astryxdesign/core/FormLayout";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import { List, ListItem } from "@astryxdesign/core/List";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import { Section } from "@astryxdesign/core/Section";
import { Selector } from "@astryxdesign/core/Selector";
import { Text } from "@astryxdesign/core/Text";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { VStack } from "@astryxdesign/core/VStack";
import { CalendarCheck2, Clock, Info, Phone, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import {
  GUEST_COUNT_OPTIONS,
  RESERVATION_TIME_SLOTS,
  RESTAURANT_BRAND,
  SEATING_AREA_OPTIONS,
} from "@/data/restaurantData";
import { submitReservationRequest } from "@/services/restaurantService";
import type { ReservationConfirmation } from "@/types/restaurant";

type IsoDate = NonNullable<DateInputProps["value"]>;

function toIsoDateString(d: Date): IsoDate {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}` as IsoDate;
}

function getDefaultBookingDate(): IsoDate {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  // Pazartesi (1) kapalı olduğu için yarın Pazartesi ise Salı gününü öner
  if (tomorrow.getDay() === 1) {
    tomorrow.setDate(tomorrow.getDate() + 1);
  }
  return toIsoDateString(tomorrow);
}

interface FormErrors {
  date?: string;
  time?: string;
  guests?: string;
  fullName?: string;
  email?: string;
  phone?: string;
}

export function ReservationsPage() {
  const navigate = useNavigate();

  const todayIso = useMemo(() => toIsoDateString(new Date()), []);
  const maxDateIso = useMemo(() => {
    const future = new Date();
    future.setDate(future.getDate() + 90);
    return toIsoDateString(future);
  }, []);

  const [date, setDate] = useState<IsoDate | undefined>(
    getDefaultBookingDate()
  );
  const [time, setTime] = useState<string>("19:30");
  const [guests, setGuests] = useState<string>("2");
  const [seatingArea, setSeatingArea] = useState<string>(
    SEATING_AREA_OPTIONS[0].id
  );
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [specialRequests, setSpecialRequests] = useState<string>("");

  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] =
    useState<ReservationConfirmation | null>(null);

  const validate = (): FormErrors => {
    const errs: FormErrors = {};

    if (!date) {
      errs.date = "Lütfen rezervasyon tarihini seçiniz.";
    } else {
      const parsed = new Date(`${date}T12:00:00`);
      if (parsed.getDay() === 1) {
        errs.date =
          "Pazartesi günleri restoranımız kapalıdır. Lütfen Salı–Pazar arası bir gün seçiniz.";
      }
    }

    if (!time) {
      errs.time = "Lütfen tercih ettiğiniz servis saatini seçiniz.";
    }

    if (!guests) {
      errs.guests = "Lütfen misafir sayısını seçiniz.";
    }

    if (fullName.trim().length < 3) {
      errs.fullName = "Lütfen adınızı ve soyadınızı eksiksiz giriniz.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      errs.email = "Rezervasyon onayı için geçerli bir e-posta adresi giriniz.";
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      errs.phone = "Lütfen en az 10 haneli geçerli bir telefon numarası giriniz.";
    }

    return errs;
  };

  const errors = hasAttemptedSubmit ? validate() : {};

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasAttemptedSubmit(true);
    setSubmitError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0 || !date) {
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitReservationRequest({
        date,
        time,
        guests,
        seatingArea,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        specialRequests: specialRequests.trim(),
      });
      setConfirmation(result);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Rezervasyon talebi işlenirken bir sorun oluştu."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedAreaLabel =
    SEATING_AREA_OPTIONS.find((a) => a.id === confirmation?.input.seatingArea)
      ?.label ?? "";
  const selectedGuestsLabel =
    GUEST_COUNT_OPTIONS.find((g) => g.value === confirmation?.input.guests)
      ?.label ?? "";

  return (
    <Section variant="transparent" paddingInline={6} paddingBlock={6}>
      <Center axis="horizontal">
        <VStack gap={8} width="100%" maxWidth={1160}>
        <SectionHeader
          eyebrow="Online Masa Rezervasyonu"
          title="Soframızda Yerinizi Ayırtın"
          subtitle="Öğle servisi, akşam tadım menüsü veya Şefin Açık Ateş Tezgahı deneyimi için tarih ve saat tercihinizi aşağıdan oluşturabilirsiniz."
          level={1}
        />

        {confirmation ? (
          /* Rezervasyon Onay Arayüzü */
          <Card padding={6} elevation="med">
            <VStack gap={5}>
              <HStack gap={3} justify="between" vAlign="center" wrap="wrap">
                <HStack gap={2} vAlign="center">
                  <Icon icon={CalendarCheck2} size="lg" color="accent" />
                  <VStack gap={0.5}>
                    <Heading level={2}>
                      Rezervasyon Talebiniz Oluşturuldu
                    </Heading>
                    <Text type="supporting" color="secondary">
                      Sayın {confirmation.input.fullName}, sizi ağırlamak için
                      sabırsızlanıyoruz.
                    </Text>
                  </VStack>
                </HStack>

                <Badge
                  label={`Referans: ${confirmation.referenceCode}`}
                  variant="success"
                />
              </HStack>

              <Divider />

              <Grid columns={{ minWidth: 240, max: 2 }} gap={4}>
                <List hasDividers density="balanced" edge="flush">
                  <ListItem
                    itemKey="conf-date"
                    label="Tarih ve Servis Saati"
                    description={`${confirmation.input.date} • Saat ${confirmation.input.time}`}
                  />
                  <ListItem
                    itemKey="conf-guests"
                    label="Misafir Sayısı"
                    description={selectedGuestsLabel}
                  />
                  <ListItem
                    itemKey="conf-area"
                    label="Salon Tercihi"
                    description={selectedAreaLabel}
                  />
                </List>

                <List hasDividers density="balanced" edge="flush">
                  <ListItem
                    itemKey="conf-contact"
                    label="İletişim Bilgileri"
                    description={`${confirmation.input.phone} • ${confirmation.input.email}`}
                  />
                  <ListItem
                    itemKey="conf-notes"
                    label="Özel Notlar & Alerjenler"
                    description={
                      confirmation.input.specialRequests ||
                      "Özel not belirtilmedi"
                    }
                  />
                  <ListItem
                    itemKey="conf-address"
                    label="Adres"
                    description={RESTAURANT_BRAND.address}
                  />
                </List>
              </Grid>

              {confirmation.isMockMode && (
                <Banner
                  status="info"
                  title="Önizleme Modu (Backend Bağlantı Bilgilendirmesi)"
                  description="Şu anda canlı bir sunucu yapılandırılmadığı için bu onay önizleme verisiyle oluşturuldu. Gerçek veritabanı ve SMS/e-posta onayı için VITE_API_BASE_URL ortam değişkenini POST /api/reservations ucuna bağlamanız yeterlidir."
                  collapsible={false}
                />
              )}

              <HStack gap={3} wrap="wrap">
                <Button
                  variant="primary"
                  label="Menüyü İnceleyin"
                  onClick={() => navigate("/menu")}
                />
                <Button
                  variant="secondary"
                  label="Yeni Bir Rezervasyon Oluştur"
                  onClick={() => {
                    setConfirmation(null);
                    setHasAttemptedSubmit(false);
                  }}
                />
              </HStack>
            </VStack>
          </Card>
        ) : (
          /* Rezervasyon Formu ve Ağırlama İlkeleri */
          <Grid columns={{ minWidth: 300, max: 2 }} gap={8} align="start">
            <Card padding={6} elevation="low">
              <form onSubmit={handleSubmit} noValidate>
                <FormLayout defaultOptionality="required">
                  <VStack gap={5}>
                    <Heading level={2}>Rezervasyon Detayları</Heading>

                    {submitError && (
                      <Banner
                        status="error"
                        title="İşlem Tamamlanamadı"
                        description={submitError}
                        collapsible={false}
                      />
                    )}

                    <DateInput
                      label="Rezervasyon Tarihi"
                      description="Pazartesi günleri hariç 90 gün sonrasına kadar seçim yapabilirsiniz"
                      value={date}
                      onChange={setDate}
                      min={todayIso}
                      max={maxDateIso}
                      weekStartsOn="mon"
                      presentation="adaptive-bottom-sheet"
                      width="100%"
                      status={
                        errors.date
                          ? { type: "error", message: errors.date }
                          : undefined
                      }
                    />

                    <Grid columns={{ minWidth: 200, max: 2 }} gap={4}>
                      <Selector
                        label="Servis Saati"
                        placeholder="Saat seçiniz"
                        options={RESERVATION_TIME_SLOTS}
                        value={time || undefined}
                        onChange={(val) => setTime(val ?? "")}
                        width="100%"
                        status={
                          errors.time
                            ? { type: "error", message: errors.time }
                            : undefined
                        }
                      />

                      <Selector
                        label="Misafir Sayısı"
                        placeholder="Kişi sayısı"
                        options={GUEST_COUNT_OPTIONS}
                        value={guests || undefined}
                        onChange={(val) => setGuests(val ?? "")}
                        width="100%"
                        status={
                          errors.guests
                            ? { type: "error", message: errors.guests }
                            : undefined
                        }
                      />
                    </Grid>

                    <RadioList
                      label="Salon ve Atmosfer Tercihi"
                      value={seatingArea}
                      onChange={setSeatingArea}
                      width="100%"
                    >
                      {SEATING_AREA_OPTIONS.map((area) => (
                        <RadioListItem
                          key={area.id}
                          value={area.id}
                          label={area.label}
                          description={area.description}
                        />
                      ))}
                    </RadioList>

                    <Divider />

                    <Heading level={3}>Misafir İletişim Bilgileri</Heading>

                    <TextInput
                      label="Adınız ve Soyadınız"
                      placeholder="Örn. Selin Karahan"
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
                        label="E-posta Adresi"
                        placeholder="ornek@eposta.com"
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
                        label="Cep Telefonu"
                        placeholder="05XX XXX XX XX"
                        autoComplete="tel"
                        value={phone}
                        onChange={setPhone}
                        width="100%"
                        status={
                          errors.phone
                            ? { type: "error", message: errors.phone }
                            : undefined
                        }
                      />
                    </Grid>

                    <TextArea
                      label="Özel Gün, Alerjen veya Masa Notunuz"
                      isOptional
                      placeholder="Doğum günü, yıldönümü, besin alerjisi veya çocuk sandalyesi talebinizi belirtebilirsiniz..."
                      rows={3}
                      maxLength={400}
                      value={specialRequests}
                      onChange={setSpecialRequests}
                      width="100%"
                    />

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      width="100%"
                      isLoading={isSubmitting}
                      label="Rezervasyonu Tamamla"
                    />
                  </VStack>
                </FormLayout>
              </form>
            </Card>

            <VStack gap={4}>
              <Card variant="muted" padding={5}>
                <VStack gap={4}>
                  <Heading level={3}>Ağırlama İlkelerimiz</Heading>

                  <List hasDividers density="spacious" edge="flush">
                    <ListItem
                      itemKey="rule-hold"
                      align="start"
                      startContent={
                        <Icon icon={Clock} size="sm" color="accent" />
                      }
                      label="Masa Opsiyon Süresi"
                      description={
                        <Text type="supporting" color="secondary">
                          Masanız rezervasyon saatinizden itibaren 20 dakika
                          boyunca sizin için ayrılmış tutulur. Gecikme durumunda
                          bizi bilgilendirmenizi rica ederiz.
                        </Text>
                      }
                    />
                    <ListItem
                      itemKey="rule-dress"
                      align="start"
                      startContent={
                        <Icon icon={ShieldCheck} size="sm" color="accent" />
                      }
                      label="Kıyafet Kodu & Vale"
                      description={
                        <Text type="supporting" color="secondary">
                          Kıyafet kodumuz {RESTAURANT_BRAND.dressCode}
                          &apos;dir. {RESTAURANT_BRAND.valetInfo}
                        </Text>
                      }
                    />
                    <ListItem
                      itemKey="rule-group"
                      align="start"
                      startContent={
                        <Icon icon={Info} size="sm" color="accent" />
                      }
                      label="12+ Kişilik Özel Davetler"
                      description={
                        <Text type="supporting" color="secondary">
                          12 misafirin üzerindeki grup yemekleri ve özel mahzen
                          odası kapatma talepleriniz için doğrudan misafir
                          ilişkileri ekibimizle görüşebilirsiniz.
                        </Text>
                      }
                    />
                    <ListItem
                      itemKey="rule-phone"
                      align="start"
                      startContent={
                        <Icon icon={Phone} size="sm" color="accent" />
                      }
                      label="Doğrudan Rezervasyon Masası"
                      description={
                        <Text type="supporting" color="secondary">
                          {RESTAURANT_BRAND.phone} (Salı–Pazar 11:00–22:00)
                        </Text>
                      }
                    />
                  </List>

                  <Button
                    variant="secondary"
                    width="100%"
                    label="Özel Etkinlik İçin İletişime Geçin"
                    onClick={() => navigate("/iletisim")}
                  />
                </VStack>
              </Card>
            </VStack>
          </Grid>
        )}
        </VStack>
      </Center>
    </Section>
  );
}
