import { type FormEvent, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { DateInput, type DateInputProps } from "@astryxdesign/core/DateInput";
import { Divider } from "@astryxdesign/core/Divider";
import { FormLayout } from "@astryxdesign/core/FormLayout";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { HStack } from "@astryxdesign/core/HStack";
import { Link } from "@astryxdesign/core/Link";
import { List, ListItem } from "@astryxdesign/core/List";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import { Section } from "@astryxdesign/core/Section";
import { Selector } from "@astryxdesign/core/Selector";
import { Text } from "@astryxdesign/core/Text";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { VStack } from "@astryxdesign/core/VStack";
import { SectionHeader } from "@/components/SectionHeader";
import {
  GUEST_COUNT_OPTIONS,
  RESERVATION_TIME_SLOTS,
  RESTAURANT_BRAND,
  SEATING_AREA_OPTIONS,
} from "@/data/restaurantData";
import { useRestaurantStore } from "@/services/restaurantStore";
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
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const { createReservation } = useRestaurantStore();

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
      errs.date = "Lütfen bir tarih seçiniz.";
    } else {
      const parsed = new Date(`${date}T12:00:00`);
      if (parsed.getDay() === 1) {
        errs.date =
          "Pazartesi günleri hazırlık nedeniyle kapalıyız; Salı–Pazar arası bir tarih seçiniz.";
      }
    }

    if (!time) {
      errs.time = "Servis saati seçiniz.";
    }

    if (!guests) {
      errs.guests = "Misafir sayısı seçiniz.";
    }

    if (fullName.trim().length < 3) {
      errs.fullName = "Ad ve soyad bilgisi gereklidir.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      errs.email = "Geçerli bir e-posta adresi giriniz.";
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      errs.phone = "En az 10 haneli telefon numarası giriniz.";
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
      const result = await createReservation({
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
          : "Rezervasyon kaydı sırasında bir hata oluştu."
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
    <Section variant="transparent" paddingInline={6} paddingBlock={8}>
      <Center axis="horizontal">
        <VStack gap={8} width="100%" maxWidth={1160}>
          <SectionHeader
            eyebrow="Masa Kaydı"
            title="Rezervasyon"
            subtitle="Öğle ve akşam servisimiz için 90 gün ilerisine kadar masa kaydı oluşturabilirsiniz."
            level={1}
          />

          {confirmation ? (
            <Card padding={8}>
              <VStack gap={6}>
                <HStack gap={4} justify="between" vAlign="start" wrap="wrap">
                  <VStack gap={1}>
                    <Text type="supporting" color="accent" weight="semibold">
                      REZERVASYON KAYDI
                    </Text>
                    <Heading level={2}>
                      {confirmation.input.fullName} Adına Masa Ayrıldı
                    </Heading>
                  </VStack>

                  <Text
                    type="body"
                    weight="semibold"
                    color="accent"
                    hasTabularNumbers
                  >
                    Kod: {confirmation.referenceCode}
                  </Text>
                </HStack>

                <Divider />

                <Grid columns={{ minWidth: 260, max: 2 }} gap={6}>
                  <List hasDividers density="balanced" edge="flush">
                    <ListItem
                      itemKey="conf-date"
                      label="Tarih & Saat"
                      description={`${confirmation.input.date} · ${confirmation.input.time}`}
                    />
                    <ListItem
                      itemKey="conf-guests"
                      label="Kişi Sayısı"
                      description={selectedGuestsLabel}
                    />
                    <ListItem
                      itemKey="conf-area"
                      label="Bölüm"
                      description={selectedAreaLabel}
                    />
                  </List>

                  <List hasDividers density="balanced" edge="flush">
                    <ListItem
                      itemKey="conf-contact"
                      label="İletişim"
                      description={`${confirmation.input.phone} · ${confirmation.input.email}`}
                    />
                    <ListItem
                      itemKey="conf-notes"
                      label="Masa Notu"
                      description={
                        confirmation.input.specialRequests || "Belirtilmedi"
                      }
                    />
                    <ListItem
                      itemKey="conf-address"
                      label="Konum"
                      description={RESTAURANT_BRAND.district}
                    />
                  </List>
                </Grid>

                {confirmation.isMockMode && (
                  <Banner
                    status="info"
                    title="Yerel Önizleme Kaydı"
                    description="Canlı sunucu tanımlı olmadığından bu kayıt tarayıcı önizlemesinde üretildi. Veritabanı bağlantısı için VITE_API_BASE_URL ortam değişkenini POST /api/reservations servisine yönlendiriniz."
                    collapsible={false}
                  />
                )}

                <HStack gap={3} wrap="wrap">
                  <Button
                    variant="primary"
                    label="Menüye Göz Atın"
                    onClick={() => navigate("/menu")}
                  />
                  <Button
                    variant="secondary"
                    label="Yeni Kayıt Oluştur"
                    onClick={() => {
                      setConfirmation(null);
                      setHasAttemptedSubmit(false);
                    }}
                  />
                </HStack>
              </VStack>
            </Card>
          ) : (
            <Grid columns={isDesktop ? 12 : 1} gap={8} align="start">
              {/* Sol 7 Sütun: Rezervasyon Formu */}
              <GridSpan columns={isDesktop ? 7 : 1}>
                <Card padding={6}>
                  <form onSubmit={handleSubmit} noValidate>
                    <FormLayout defaultOptionality="required">
                      <VStack gap={5}>
                        {submitError && (
                          <Banner
                            status="error"
                            title="Kayıt Oluşturulamadı"
                            description={submitError}
                            collapsible={false}
                          />
                        )}

                        <DateInput
                          label="Tarih"
                          description="Salı – Pazar günleri arası seçim yapabilirsiniz"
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
                            label="Saat"
                            placeholder="Servis saati"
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
                          label="Bölüm Tercihi"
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

                        <TextInput
                          label="Ad Soyad"
                          placeholder="Selin Karahan"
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
                            placeholder="selin@ornek.com"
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
                            placeholder="0532 000 00 00"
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
                          label="Alerjen veya Masa Notu"
                          isOptional
                          placeholder="Besin alerjisi, tadım menüsü tercihi veya özel notunuz..."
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
                          label="Masa Kaydını Onayla"
                        />
                      </VStack>
                    </FormLayout>
                  </form>
                </Card>
              </GridSpan>

              {/* Sağ 5 Sütun: Çerçevesiz Editoryal Ağırlama Notları */}
              <GridSpan columns={isDesktop ? 5 : 1}>
                <VStack gap={5}>
                  <Text type="supporting" color="accent" weight="semibold">
                    REZERVASYON NOTLARI
                  </Text>

                  <VStack gap={4}>
                    <VStack gap={1}>
                      <Heading level={4}>Masa Bekletme Süresi</Heading>
                      <Text type="supporting" color="secondary">
                        Ayrılan masalar rezervasyon saatinden itibaren 20 dakika
                        boyunca tutulmaktadır. Gecikme halinde telefonla bilgi
                        verilmesini rica ederiz.
                      </Text>
                    </VStack>

                    <Divider />

                    <VStack gap={1}>
                      <Heading level={4}>Kış Tadım Menüsü</Heading>
                      <Text type="supporting" color="secondary">
                        Beş aşamalı akşam tadım menümüz 18:30 – 21:30 saatleri
                        arasında tüm masanın katılımıyla servis edilir.
                      </Text>
                    </VStack>

                    <Divider />

                    <VStack gap={1}>
                      <Heading level={4}>Mahzen Özel Sofrası (8–16 Kişi)</Heading>
                      <Text type="supporting" color="secondary">
                        Sekiz misafirin üzerindeki gruplar ve kapalı davetler
                        için alt kattaki taş mahzen odamız tahsis edilir.
                      </Text>
                      <Link
                        href="/iletisim"
                        type="supporting"
                        onClick={(e) => {
                          e.preventDefault();
                          navigate("/iletisim");
                        }}
                      >
                        Özel grup talebi gönderin →
                      </Link>
                    </VStack>

                    <Divider />

                    <VStack gap={1}>
                      <Heading level={4}>Doğrudan Masa Hattı</Heading>
                      <Text
                        type="supporting"
                        color="secondary"
                        hasTabularNumbers
                      >
                        {RESTAURANT_BRAND.phone} · Salı–Pazar 11:00 – 22:00
                      </Text>
                    </VStack>
                  </VStack>
                </VStack>
              </GridSpan>
            </Grid>
          )}
        </VStack>
      </Center>
    </Section>
  );
}
