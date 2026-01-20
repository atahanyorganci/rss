import { z } from "zod";

/**
 * RSS 2.0 Category element
 * @see https://www.rssboard.org/rss-specification#ltcategorygtSubelementOfLtitemgt
 */
export const RssCategorySchema = z.object({
	domain: z.string().optional(),
	value: z.string(),
});
export type RssCategory = z.infer<typeof RssCategorySchema>;

/**
 * RSS 2.0 Enclosure element - describes a media object attached to the item
 * @see https://www.rssboard.org/rss-specification#ltenclosuregtSubelementOfLtitemgt
 */
export const RssEnclosureSchema = z.object({
	url: z.url(),
	length: z.number().int().nonnegative(),
	type: z.string(),
});
export type RssEnclosure = z.infer<typeof RssEnclosureSchema>;

/**
 * RSS 2.0 GUID element - globally unique identifier for the item
 * @see https://www.rssboard.org/rss-specification#ltguidgtSubelementOfLtitemgt
 */
export const RssGuidSchema = z.object({
	isPermaLink: z.boolean().optional().default(true),
	value: z.string(),
});
export type RssGuid = z.infer<typeof RssGuidSchema>;

/**
 * RSS 2.0 Source element - the RSS channel from which the item came
 * @see https://www.rssboard.org/rss-specification#ltsourcegtSubelementOfLtitemgt
 */
export const RssSourceSchema = z.object({
	url: z.url(),
	value: z.string(),
});
export type RssSource = z.infer<typeof RssSourceSchema>;

/**
 * RSS 2.0 Item element
 * All elements are optional, but at least one of title or description must be present
 * @see https://www.rssboard.org/rss-specification#hrelementsOfLtitemgt
 */
export const RssItemSchema = z
	.object({
		title: z.string().optional(),
		link: z.url().optional(),
		description: z.string().optional(),
		author: z.email().optional(),
		categories: z.array(RssCategorySchema).optional(),
		comments: z.url().optional(),
		enclosure: RssEnclosureSchema.optional(),
		guid: RssGuidSchema.optional(),
		pubDate: z.iso.datetime().optional(),
		source: RssSourceSchema.optional(),
	})
	.refine(item => item.title !== undefined || item.description !== undefined, {
		message: "At least one of 'title' or 'description' must be present",
	});
export type RssItem = z.infer<typeof RssItemSchema>;

/**
 * RSS 2.0 Image element - specifies a GIF, JPEG or PNG image
 * @see https://www.rssboard.org/rss-specification#ltimagegtSubelementOfLtchannelgt
 */
export const RssImageSchema = z.object({
	url: z.url(),
	title: z.string(),
	link: z.url(),
	width: z.number().int().min(1).max(144).optional().default(88),
	height: z.number().int().min(1).max(400).optional().default(31),
	description: z.string().optional(),
});
export type RssImage = z.infer<typeof RssImageSchema>;

/**
 * RSS 2.0 Cloud element - allows processes to register with a cloud
 * @see https://www.rssboard.org/rss-specification#ltcloudgtSubelementOfLtchannelgt
 */
export const RssCloudSchema = z.object({
	domain: z.string(),
	port: z.number().int().min(1).max(65535),
	path: z.string(),
	registerProcedure: z.string(),
	protocol: z.enum(["xml-rpc", "soap", "http-post"]),
});
export type RssCloud = z.infer<typeof RssCloudSchema>;

/**
 * RSS 2.0 TextInput element - specifies a text input box
 * @see https://www.rssboard.org/rss-specification#lttextinputgtSubelementOfLtchannelgt
 */
export const RssTextInputSchema = z.object({
	title: z.string(),
	description: z.string(),
	name: z.string(),
	link: z.url(),
});
export type RssTextInput = z.infer<typeof RssTextInputSchema>;

/**
 * Days of the week for skipDays element
 */
export const DayOfWeekSchema = z.enum(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]);
export type DayOfWeek = z.infer<typeof DayOfWeekSchema>;

/**
 * Hour (0-23) for skipHours element
 */
export const HourSchema = z.number().int().min(0).max(23);
export type Hour = z.infer<typeof HourSchema>;

/**
 * RSS 2.0 Channel element
 * @see https://www.rssboard.org/rss-specification#requiredChannelElements
 * @see https://www.rssboard.org/rss-specification#optionalChannelElements
 */
export const RssChannelSchema = z.object({
	// Required elements
	title: z.string(),
	link: z.url(),
	description: z.string(),

	// Optional elements
	language: z.string().optional(),
	copyright: z.string().optional(),
	managingEditor: z.email().optional(),
	webMaster: z.email().optional(),
	pubDate: z.iso.datetime().optional(),
	lastBuildDate: z.iso.datetime().optional(),
	categories: z.array(RssCategorySchema).optional(),
	generator: z.string().optional(),
	docs: z.url().optional(),
	cloud: RssCloudSchema.optional(),
	ttl: z.number().int().nonnegative().optional(),
	image: RssImageSchema.optional(),
	rating: z.string().optional(),
	textInput: RssTextInputSchema.optional(),
	skipHours: z.array(HourSchema).max(24).optional(),
	skipDays: z.array(DayOfWeekSchema).max(7).optional(),

	// Items
	items: z.array(RssItemSchema).optional(),
});
export type RssChannel = z.infer<typeof RssChannelSchema>;

/**
 * RSS 2.0 Feed root element
 * @see https://www.rssboard.org/rss-specification
 */
export const RssFeedSchema = z.object({
	version: z.literal("2.0"),
	channel: RssChannelSchema,
});
export type RssFeed = z.infer<typeof RssFeedSchema>;
