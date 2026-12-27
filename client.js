window.__ModuleLoader__.load({
id: 'dsh-mail-sticky-notes',
factory(require) {
  const module = { exports: {} };
  const exports = module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/client/entry.tsx
var entry_exports = {};
__export(entry_exports, {
  App: () => App,
  BoardNotesApp: () => BoardNotesApp,
  apply: () => apply,
  cssEscape: () => cssEscape,
  ensureStyles: () => ensureStyles,
  inject: () => inject,
  watchDarkTheme: () => watchDarkTheme
});
module.exports = __toCommonJS(entry_exports);
var React3 = __toESM(require("react"));

// src/client/i18n-en.ts
var EN = {
  "\uFF1B\u53E6\u6709 {n} \u5C01\u672A\u5904\u7406\uFF08\u8FBE\u5355\u6B21\u4E0A\u9650\uFF09": "; {n} more unprocessed (hit the per-sync limit)",
  "\uFF08\u5F53\u524D\u7B5B\u9009\uFF1A\u5DF2\u5B8C\u6210\uFF09": "(current filter: Done)",
  "\uFF08\u6CA1\u6709\u53EF\u663E\u793A\u7684\u6B63\u6587\uFF09": "(No body text available)",
  "(\u672A\u77E5\u53D1\u4EF6\u4EBA)": "(Unknown sender)",
  "(\u65E0\u4E3B\u9898)": "(No subject)",
  "{n} \u5F20\u5F85\u5904\u7406": "{n} to handle",
  "{n} \u5F20\u5361\u7247": "{n} cards",
  "{title}\uFF0C{status}": "{title}, {status}",
  "\u300C{excerpt}\u300D\u5C06\u88AB\u5220\u9664\uFF0C\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002": '"{excerpt}" will be deleted. This cannot be undone.',
  "\u300C{subject}\u300D\u5C06\u4E0D\u518D\u663E\u793A\u5728\u90AE\u4EF6\u52A8\u6001\u5217\u8868\u91CC\u3002\u90AE\u7BB1\u91CC\u7684\u539F\u90AE\u4EF6\u548C\u5BF9\u5E94\u4FBF\u7B7E\u90FD\u4E0D\u4F1A\u88AB\u5220\u9664\u3002": '"{subject}" will be hidden from the mail feed. The original email and its note are kept.',
  "\u300C{title}\u300D\u5C06\u4ECE\u4FBF\u7B7E\u5899\u79FB\u9664\uFF0C\u540C\u4E00\u90AE\u4EF6\u7EBF\u7A0B\u4E4B\u540E\u7684\u65B0\u884C\u52A8\u8981\u6C42\u4E5F\u4E0D\u4F1A\u81EA\u52A8\u91CD\u65B0\u51FA\u73B0\u3002\u5220\u9664\u540E 5 \u79D2\u5185\u53EF\u64A4\u9500\u3002": '"{title}" will be removed from the wall, and new requests in the same thread will not come back automatically. You can undo for 5 seconds.',
  "\u6309\u989C\u8272\u7B5B\u9009": "Filter by color",
  "\u628A\u9700\u8981\u4F60\u5904\u7406\u7684\u90AE\u4EF6\uFF0C\u8D34\u6210\u4E00\u5899\u4FBF\u7B7E": "Turn emails that need you into a wall of sticky notes",
  "\u5305\u542B\u5168\u90E8\u5B57\u6BB5\uFF0C\u4FBF\u4E8E\u5907\u4EFD": "Includes every field, for backups",
  "\u4FDD\u5B58": "Save",
  "\u4FDD\u5B58\u5E76\u5F00\u59CB": "Save and start",
  "\u4FDD\u5B58\u8BBE\u7F6E": "Save settings",
  "\u4FDD\u5B58\u4E2D\u2026": "Saving\u2026",
  "\u7F16\u8F91": "Edit",
  "\u7F16\u8F91\u4FBF\u7B7E": "Edit note",
  "\u7F16\u8F91\u5907\u5FD8\u5F55": "Edit memo",
  "\u4FBF\u7B7E\u5185\u5BB9": "Note content",
  "\u4FBF\u7B7E\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A": "Note content cannot be empty",
  "\u4FBF\u7B7E\u5899\u52A0\u8F7D\u5931\u8D25": "Failed to load the note wall",
  "\u4FBF\u7B7E\u5899\u9047\u5230\u95EE\u9898": "The note wall ran into a problem",
  "\u4FBF\u7B7E\u89C6\u56FE": "Note view",
  "\u4FBF\u7B7E\u989C\u8272": "Note color",
  "\u4FBF\u7B7E\u5DF2\u6062\u590D": "Note restored",
  "\u4FBF\u7B7E\u5DF2\u5220\u9664": "Note deleted",
  "\u4FBF\u7B7E\u4E0E\u90AE\u4EF6\u5168\u6587": "Note and full email",
  "\u4FBF\u7B7E\u4E0E\u90AE\u4EF6\u5168\u6587 \xB7 \u5728 DSH \u5185\u67E5\u770B \xB7 \u53EA\u8BFB": "Note and full email \xB7 read-only in DSH",
  "\u4FBF\u7B7E\u72B6\u6001": "Note status",
  "\u6807\u9898\uFF1D\u8981\u505A\u7684\u4E8B \xB7 \u6458\u8981\uFF1D\u90AE\u4EF6\u5185\u5BB9\u603B\u7ED3 \xB7 \u5168\u6587\u70B9\u4E0A\u65B9\u94FE\u63A5": "Title = what to do \xB7 summary = email recap \xB7 open the link above for the full text",
  "\u6807\u9898\u4E0D\u80FD\u4E3A\u7A7A": "Title cannot be empty",
  "\u4E0D\u5199\u5165\u914D\u7F6E\uFF0C\u53EA\u52A0\u5BC6\u5B58\u672C\u673A": "Stored encrypted on this machine only, never in config",
  "\u4E0D\u8981\u7528\u767B\u5F55\u5BC6\u7801\u3002QQ/163/\u4F01\u4E1A\u90AE\u7BB1\u9700\u8981\u5728\u7F51\u9875\u7248\u91CC\u751F\u6210\u300C\u6388\u6743\u7801 / \u5E94\u7528\u4E13\u7528\u5BC6\u7801\u300D\u3002": "Do not use your login password. For QQ/163/corporate mail, generate an app password in the web settings.",
  "\u4E0D\u5360\u7528\u4E3B\u89C6\u7EBF\uFF0C\u70B9\u51FB\u5C55\u5F00": "Out of the way \u2014 click to expand",
  "\u91C7\u7EB3\u5230\u63CF\u8FF0": "Add to description",
  "\u6D4B\u8BD5\u8FDE\u63A5": "Test connection",
  "\u6D4B\u8BD5\u4E2D\u2026": "Testing\u2026",
  "\u67E5\u770B\u90AE\u4EF6\u5168\u6587": "View full email",
  "\u64A4\u9500\uFF08{s}s\uFF09": "Undo ({s}s)",
  "\u4ECE\u672A": "Never",
  "\u4ECE\u90AE\u4EF6\u52A8\u6001\u4E2D\u79FB\u9664\uFF1F": "Remove from mail feed?",
  "\u4ECE\u90AE\u4EF6\u52A8\u6001\u4E2D\u79FB\u9664\uFF08\u4E0D\u5F71\u54CD\u90AE\u7BB1\u548C\u4FBF\u7B7E\uFF09": "Remove from mail feed (keeps the email and note)",
  "\u4ECE\u90AE\u7BB1\u62C9\u53D6\u6700\u8FD1\u7684\u90AE\u4EF6\u5E76\u751F\u6210\u5F85\u529E": "Pull recent mail from the mailbox and create notes",
  "\u5927\u6A21\u578B\uFF08\u8C03\u7528\u5931\u8D25\u4F1A\u81EA\u52A8\u964D\u7EA7\u4E3A\u89C4\u5219\u6A21\u5F0F\uFF09": "LLM (falls back to rule mode on failure)",
  "\u5F85\u529E": "To do",
  "\u5F85\u786E\u8BA4\u7684\u65B0\u8FDB\u5C55": "New progress awaiting confirmation",
  "\u5355\u6B21\u4E0A\u9650\uFF08\u5C01\uFF09": "Per-sync limit (emails)",
  "\u5907\u5FD8\u5F55\u5185\u5BB9": "Memo content",
  "\u5907\u5FD8\u5F55\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A": "Memo content cannot be empty",
  "\u5907\u5FD8\u5F55\u989C\u8272": "Memo color",
  "\u5907\u5FD8\u5F55\u72B6\u6001": "Memo status",
  "\u5907\u5FD8\u5F55\u89C6\u56FE": "Memo view",
  "\u65B0\u5EFA\u5907\u5FD8\u5F55": "New memo",
  "\u6CA1\u6709\u5339\u914D\u7684\u5907\u5FD8\u5F55": "No matching memos",
  "\u6CA1\u6709\u5F85\u529E\u6216\u8FDB\u884C\u4E2D\u7684\u5907\u5FD8\u5F55": "No open or in-progress memos",
  "\u5DF2\u5B8C\u6210\u7684\u5907\u5FD8\u5F55\u90FD\u5728\u300C\u5DF2\u5B8C\u6210 \xB7 \u5F52\u6863\u300D\u91CC\u3002": "All done memos are in Done \xB7 Archived.",
  "\u5F52\u6863\u91CC\u8FD8\u6CA1\u6709\u5DF2\u5B8C\u6210\u7684\u5907\u5FD8\u5F55": "No done memos in the archive yet",
  "\u628A\u5907\u5FD8\u5F55\u72B6\u6001\u8BBE\u4E3A\u300C\u5DF2\u5B8C\u6210\u300D\u540E\u4F1A\u81EA\u52A8\u6536\u8FDB\u8FD9\u91CC\u3002": "Set a memo status to Done and it will be collected here automatically.",
  "\u5220\u9664\u5907\u5FD8\u5F55": "Delete memo",
  "\u5F53\u524D\u5904\u4E8E\u79BB\u7EBF\u72B6\u6001\uFF0C\u672C\u5730\u6570\u636E\u4ECD\u53EF\u67E5\u770B\u548C\u7F16\u8F91\uFF1B\u7F51\u7EDC\u6062\u590D\u540E\u4F1A\u81EA\u52A8\u91CD\u8FDE": "Offline \u2014 local data stays viewable and editable; reconnects automatically.",
  "\u5F53\u524D\u5904\u4E8E\u79BB\u7EBF\u72B6\u6001\uFF08\u672C\u5730\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u8FBE\uFF09\uFF0C\u5386\u53F2\u4FBF\u7B7E\u4ECD\u53EF\u67E5\u770B\u548C\u7F16\u8F91\uFF1B\u6062\u590D\u540E\u4F1A\u81EA\u52A8\u91CD\u8FDE": "Offline (local service unreachable) \u2014 existing notes stay viewable and editable; reconnects automatically.",
  "\u5F53\u524D\u79BB\u7EBF\uFF1A\u5386\u53F2\u4FBF\u7B7E\u4ECD\u53EF\u67E5\u770B\u548C\u7F16\u8F91\u3002\u7F51\u7EDC\u6216\u672C\u5730\u670D\u52A1\u6062\u590D\u540E\u5373\u53EF\u91CD\u65B0\u62C9\u53D6\u90AE\u4EF6\u3002": "Offline: existing notes stay viewable and editable. Pull mail again once the network or local service is back.",
  "\u5F53\u524D\u4F7F\u7528\u5927\u6A21\u578B\u8BC6\u522B\u5F85\u529E\uFF1B\u8C03\u7528\u5931\u8D25\u65F6\u81EA\u52A8\u964D\u7EA7\u4E3A\u89C4\u5219\u6A21\u5F0F": "Using the LLM to detect tasks; falls back to rule mode on failure",
  "\u5F53\u524D\u4F7F\u7528\u89C4\u5219\u6A21\u5F0F\uFF1A\u6309\u884C\u52A8\u8BCD\uFF08\u8BF7\u3001\u9EBB\u70E6\u3001\u9700\u8981\u3001reply\u3001deadline \u7B49\uFF09\u8BC6\u522B\u5F85\u529E\uFF0C\u4E0D\u8C03\u7528\u5927\u6A21\u578B": "Rule mode: detects tasks by action words (please, need, reply, deadline\u2026). No LLM calls.",
  "\u5BFC\u51FA JSON": "Export JSON",
  "\u5BFC\u51FA Markdown": "Export Markdown",
  "\u5BFC\u51FA\u4FBF\u7B7E": "Export notes",
  "\u4F4E": "Low",
  "\u70B9\u51FB\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\uFF0C\u4ECE\u6700\u8FD1\u51E0\u5929\u7684\u90AE\u4EF6\u91CC\u627E\u51FA\u9700\u8981\u4F60\u5904\u7406\u7684\u4E8B\uFF0C\u751F\u6210\u4FBF\u7B7E\u3002\u91CD\u590D\u62C9\u53D6\u4E0D\u4F1A\u4EA7\u751F\u91CD\u590D\u4FBF\u7B7E\u3002": 'Click "Pull mail" to find what needs you in recent emails and turn it into notes. Pulling again never duplicates notes.',
  "\u70B9\u51FB\u7F16\u8F91\uFF1A\u8FD9\u91CC\u5199\u300C\u6211\u8981\u505A\u7684\u4E8B\u300D\uFF0C\u6700\u591A\u663E\u793A\u4E24\u884C": "Click to edit: what you need to do, two lines max",
  "\u70B9\u51FB\u5C55\u5F00 / \u6536\u8D77": "Click to expand / collapse",
  "\u7AEF\u53E3": "Port",
  "\u7AEF\u53E3\u5FC5\u987B\u662F 1\u201365535 \u7684\u6570\u5B57": "Port must be a number between 1 and 65535",
  "\u65AD\u5F00\u90AE\u7BB1\u5E76\u6E05\u7A7A\u6570\u636E": "Disconnect mailbox and clear data",
  "\u65AD\u5F00\u90AE\u7BB1\u4F1A\u5220\u9664\u672C\u673A\u4FDD\u5B58\u7684\u5168\u90E8\u4FBF\u7B7E\u3001\u90AE\u4EF6\u65E5\u5FD7\u548C\u51ED\u636E\uFF0C\u4E14\u4E0D\u53EF\u6062\u590D\u3002\u786E\u5B9A\u7EE7\u7EED\uFF1F": "Disconnecting deletes every note, mail log and credential stored on this machine, permanently. Continue?",
  "\u5BF9\u90AE\u4EF6\u5185\u5BB9\u7684\u6982\u62EC\u603B\u7ED3\uFF1B\u5B8C\u6574\u90AE\u4EF6\u70B9\u4E0A\u9762\u7684\u300C\u67E5\u770B\u90AE\u4EF6\u5168\u6587\u300D": 'A short recap of the email; for the full text use "View full email" above',
  "\u591A\u8D26\u53F7": "Multiple accounts",
  "\u989D\u5916\u90AE\u7BB1\u4F1A\u548C\u4E3B\u8D26\u53F7\u4E00\u8D77\u62C9\u53D6\uFF1B\u4FBF\u7B7E\u6309\u8D26\u53F7\u533A\u5206\u7EBF\u7A0B\uFF0C\u4E92\u4E0D\u8986\u76D6\u3002": "Extra mailboxes are pulled together with the main one; notes are scoped per account and never merged.",
  "\u53D1\u4EF6\u4EBA": "Sender",
  "\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9\u6587\u672C": "Copy failed \u2014 please select the text manually",
  "\u590D\u5236\u6B63\u6587": "Copy body",
  "\u521A\u521A": "Just now",
  "\u9AD8": "High",
  "\u66F4\u6362\u989C\u8272": "Change color",
  "\u66F4\u65B0\u72B6\u6001": "Update status",
  "\u52FE\u9009\u591A\u5F20\u4FBF\u7B7E\u540E\u4E00\u6B21\u6539\u72B6\u6001": "Select several notes to change their status at once",
  "\u5173\u95ED": "Close",
  "\u5173\u95ED\u8BBE\u7F6E": "Close settings",
  "\u5173\u95ED\u8BE6\u60C5": "Close details",
  "\u5173\u95ED\u5F15\u5BFC": "Close guide",
  "\u89C4\u5219\u6A21\u5F0F": "Rule mode",
  "\u89C4\u5219\u6A21\u5F0F\u6309\u884C\u52A8\u8BCD\uFF08\u8BF7\u3001\u9EBB\u70E6\u3001\u9700\u8981\u3001deadline\u3001\u524D\u5B8C\u6210\u3001\u56DE\u590D\u3001please\u3001ASAP \u7B49\uFF09\u5224\u65AD\u5F85\u529E\uFF0C\u4E0D\u8054\u7F51\u3001\u4E0D\u9700\u8981 Key\u3002": "Rule mode flags tasks by action words (please, need, deadline, reply, ASAP\u2026). It works offline and needs no API key.",
  "\u8FD8\u6CA1\u6709\u989D\u5916\u8D26\u53F7\uFF0C\u5F53\u524D\u53EA\u7528\u4E0A\u65B9\u7684\u4E3B\u8D26\u53F7\u3002": "No extra accounts yet \u2014 only the main account above is used.",
  "\u8FD8\u6CA1\u6709\u5907\u5FD8\u5F55": "No memos yet",
  "\u8FD8\u6CA1\u6709\u90AE\u4EF6\u8BB0\u5F55\u3002\u70B9\u51FB\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\u62C9\u53D6\u6700\u8FD1\u7684\u90AE\u4EF6\u3002": 'No mail yet. Click "Pull mail" to fetch recent emails.',
  "\u5FFD\u7565": "Dismiss",
  "\u5FFD\u7565\u6B64\u8FDB\u5C55": "Dismiss this update",
  "\u6B22\u8FCE\u4F7F\u7528\u90AE\u4EF6\u4FBF\u7B7E": "Welcome to Mail Notes",
  "\u6362\u4E2A\u989C\u8272\u7B5B\u9009\uFF0C\u6216\u6E05\u7A7A\u641C\u7D22\u5173\u952E\u8BCD\u8BD5\u8BD5\u3002": "Try another color filter, or clear the search.",
  "\u6062\u590D\u9ED8\u8BA4": "Restore defaults",
  "\u622A\u6B62": "Due",
  "\u622A\u6B62\u65F6\u95F4 {date}\uFF0C\u5DF2\u8FC7\u671F": "Due {date} \u2014 overdue",
  "\u8FDB\u884C\u4E2D": "In progress",
  "\u5C31\u7EEA": "Ready",
  "\u5907\u5FD8\u5F55": "Memos",
  "\u5907\u5FD8\u5F55\u53EF\u4EE5\u968F\u624B\u8BB0\u5F55\u3001\u9009\u4E2A\u989C\u8272\u3001\u6807\u4E2A\u72B6\u6001\uFF0C\u548C\u90AE\u4EF6\u5F85\u529E\u5206\u5F00\u4FDD\u5B58\u3002": "Memos are quick scribbles with a color and a status, kept apart from mail tasks.",
  "\u5907\u5FD8\u5F55\u8272\u677F\u4E0E\u72B6\u6001\u5DF2\u6062\u590D\u9ED8\u8BA4": "Memo colors and statuses restored to defaults",
  "\u5907\u5FD8\u5F55\u5DF2\u66F4\u65B0": "Memo updated",
  "\u5907\u5FD8\u5F55\u5DF2\u5220\u9664": "Memo deleted",
  "\u5907\u5FD8\u5F55\u5DF2\u6DFB\u52A0": "Memo added",
  "\u5907\u5FD8\u5F55\u4E0E\u90AE\u4EF6\u5F85\u529E\u5206\u5F00\u4FDD\u5B58\uFF0C\u4E92\u4E0D\u5F71\u54CD": "Memos and mail tasks are stored separately and never affect each other",
  "\u5F00\u542F\u540E\u6309\u95F4\u9694\u81EA\u52A8\u62C9\u53D6\u90AE\u4EF6\uFF08\u9ED8\u8BA4\u5173\u95ED\uFF0C\u53EF\u968F\u65F6\u624B\u52A8\u62C9\u53D6\uFF09": "Pull mail automatically at the interval below (off by default; you can always pull manually)",
  "\u5F00\u59CB": "Get started",
  "\u62C9\u53D6\u8303\u56F4\uFF08\u5929\uFF09": "Lookback window (days)",
  "\u62C9\u53D6\u5931\u8D25": "Pull failed",
  "\u62C9\u53D6\u5B8C\u6210\uFF1A\u65B0\u589E {created} \u5F20\uFF0C\u8DF3\u8FC7 {skipped} \u5C01{cap}": "Pull finished: {created} notes added, {skipped} emails skipped{cap}",
  "\u62C9\u53D6\u90AE\u4EF6": "Pull mail",
  "\u62C9\u53D6\u4E2D": "Pulling\u2026",
  "\u62C9\u53D6\u6700\u65B0\u90AE\u4EF6": "Pull latest mail",
  "\u6765\u6E90\uFF1AIMAP \u90AE\u7BB1": "Source: IMAP mailbox",
  "\u6765\u6E90\uFF1AIMAP \u90AE\u7BB1\uFF08\u70B9\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\u624B\u52A8\u62C9\u53D6\uFF09": 'Source: IMAP mailbox (click "Pull mail" to fetch manually)',
  "\u79BB\u7EBF": "Offline",
  "\u4F8B\u5982 DeepSeek\uFF1Ahttps://api.deepseek.com/v1\uFF1B\u7559\u7A7A\u5219\u4E0D\u7528\u5927\u6A21\u578B\u3002": "e.g. DeepSeek: https://api.deepseek.com/v1 \u2014 leave empty to skip the LLM.",
  "\u8FDE\u63A5\u6210\u529F": "Connected",
  "\u8FDE\u63A5\u4F60\u7684\u90AE\u7BB1": "Connect your mailbox",
  "\u8FDE\u63A5\u5931\u8D25": "Connection failed",
  "\u6CA1\u6709\u5339\u914D\u7684\u4FBF\u7B7E": "No matching notes",
  "\u6CA1\u6709\u5DF2\u5B8C\u6210\u7684\u4FBF\u7B7E\u3002": "No completed notes.",
  "\u6BCF\u5C01\u90AE\u4EF6\u90FD\u5728\u8FD9\u91CC\uFF1A\u5DF2\u8BC6\u522B\u7684\u53EF\u70B9\u5F00\u8DF3\u5230\u5BF9\u5E94\u4FBF\u7B7E\uFF0C\u8DF3\u8FC7\u7684\u6807\u7740\u539F\u56E0\uFF0C\u65B9\u4FBF\u4F60\u6838\u5BF9\u6709\u6CA1\u6709\u6F0F\u6D3B\u3002": "Every email lands here: recognized ones jump to their note, skipped ones show why \u2014 so you can check nothing was missed.",
  "\u6A21\u578B\u540D\u79F0": "Model name",
  "\u5185\u5BB9": "Content",
  "\u914D\u7F6E\u5DF2\u4FDD\u5B58\uFF0C\u70B9\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\u5F00\u59CB\u5BFC\u5165": 'Settings saved \u2014 click "Pull mail" to start importing',
  "\u914D\u7F6E\u90AE\u7BB1": "Set up mailbox",
  "\u914D\u7F6E\u90AE\u7BB1\u540E\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u6536\u5230\u7684\u6BCF\u4E00\u5C01\u90AE\u4EF6\u3002": "Once the mailbox is set up, every received email shows up here.",
  "\u6279\u91CF\u64CD\u4F5C": "Batch actions",
  "\u6279\u91CF\u76EE\u6807\u72B6\u6001": "Target status for batch",
  "\u542F\u52A8\u65F6\u5982\u679C\u6CA1\u6709\u6253\u5F00\u5176\u4ED6\u9762\u677F\uFF0C\u81EA\u52A8\u6253\u5F00\u4FBF\u7B7E\u5899": "Open the note wall on start unless another panel is already open",
  "\u542F\u7528\u5927\u6A21\u578B\u8BC6\u522B\uFF08\u672A\u586B\u5199\u6216\u672A\u542F\u7528\u65F6\u81EA\u52A8\u4F7F\u7528\u89C4\u5219\u6A21\u5F0F\uFF09": "Enable LLM detection (rule mode is used when this is off or unconfigured)",
  "\u5207\u6362\u4E3A\u4E2D\u6587": "Switch to Chinese",
  "\u6E05\u9664\u7B5B\u9009": "Clear filter",
  "\u6E05\u9664\u641C\u7D22": "Clear search",
  "\u6E05\u7A7A": "Clear",
  "\u6E05\u7A7A\u4FBF\u7B7E\u3001\u65E5\u5FD7\u3001\u53BB\u91CD\u8BB0\u5F55\u4E0E\u5DF2\u4FDD\u5B58\u7684\u90AE\u7BB1/\u6A21\u578B\u51ED\u636E": "Wipe notes, mail log, de-duplication records and saved mailbox/LLM credentials",
  "\u6E05\u7406\u793A\u4F8B": "Clear demo data",
  "\u8BF7\u68C0\u67E5\u90AE\u7BB1\u914D\u7F6E\u540E\u91CD\u8BD5": "Check the mailbox settings and try again",
  "\u8BF7\u6C42\u8D85\u65F6\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u662F\u5426\u6B63\u5E38": "Request timed out \u2014 check that the local service is running",
  "\u8BF7\u586B\u5199 IMAP \u670D\u52A1\u5668\uFF0C\u4F8B\u5982 imap.qq.com": "Enter the IMAP server, e.g. imap.qq.com",
  "\u8BF7\u586B\u5199\u90AE\u7BB1\u5730\u5740": "Enter the email address",
  "\u8BF7\u586B\u5199\u90AE\u7BB1\u5730\u5740\u3001IMAP \u670D\u52A1\u5668\u548C\u5BC6\u7801": "Enter the email address, IMAP server and password",
  "\u5927\u6A21\u578B\u8BC6\u522B": "LLM detection",
  "\u5171 {n} \u5F20\u5361\u7247": "{n} cards",
  "\u70B9\u51FB\u7F16\u8F91": "Click to edit",
  "\u6B63\u5728\u52A0\u8F7D\u5907\u5FD8\u5F55\u2026": "Loading notes\u2026",
  "\u5907\u5FD8\u5F55\u52A0\u8F7D\u5931\u8D25": "Failed to load notes",
  "\u89C4\u5219\u6A21\u5F0F\uFF08\u964D\u7EA7\uFF09": "Rule mode (fallback)",
  "\u8BF7\u5148\u914D\u7F6E\u90AE\u7BB1": "Set up a mailbox first",
  "\u53D6\u6D88": "Cancel",
  "\u53BB\u8BBE\u7F6E": "Open settings",
  "\u5168\u90E8": "All",
  "\u5168\u90E8\u989C\u8272": "All colors",
  "\u5168\u9009\u672C\u9875": "Select all on page",
  "\u786E\u8BA4\u5220\u9664": "Confirm delete",
  "\u4EFB\u52A1\u8BC6\u522B\u65B9\u5F0F\uFF08\u5927\u6A21\u578B\uFF09": "Task detection (LLM)",
  "\u8272\u677F": "Palette",
  "\u8272\u677F\u88AB\u914D\u7F6E\u6E05\u7A7A\uFF0C\u989C\u8272\u5DF2\u9501\u5B9A\u4E3A\u9ED8\u8BA4\u9996\u8272\u3002": "The palette is empty in config, so colors are locked to the default first color.",
  "\u5220\u9664": "Delete",
  "\u5220\u9664\u4FBF\u7B7E": "Delete note",
  "\u5220\u9664\u5907\u5FD8\u5F55\uFF1F": "Delete this memo?",
  "\u5220\u9664\u90AE\u4EF6\u8BB0\u5F55\uFF1A{subject}": "Delete mail record: {subject}",
  "\u5220\u9664\u8FD9\u5F20\u4FBF\u7B7E\uFF1F": "Delete this note?",
  "\u4E0A\u6B21\u540C\u6B65 {time}": "Last sync {time}",
  "\u5C1A\u672A\u914D\u7F6E\u90AE\u7BB1": "No mailbox configured",
  "\u5C1A\u672A\u914D\u7F6E\u90AE\u7BB1\uFF1A\u8BF7\u5728\u8BBE\u7F6E\u91CC\u586B\u5199 IMAP \u670D\u52A1\u5668\u548C\u5E94\u7528\u4E13\u7528\u5BC6\u7801": "No mailbox configured: enter the IMAP server and app password in settings",
  "\u5C1A\u672A\u586B\u5199\u90AE\u7BB1": "Email not set",
  "\u5C1A\u672A\u540C\u6B65": "Not synced yet",
  "\u8BBE\u7F6E": "Settings",
  "\u8BBE\u7F6E\u91CC\u628A\u8272\u677F\u6E05\u7A7A\u4E86\uFF0C\u989C\u8272\u5DF2\u9501\u5B9A": "The palette is empty in settings, so colors are locked",
  "\u8BBE\u7F6E\u4E00\u6B21\u90AE\u7BB1\u540E\uFF0C\u70B9\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\u5C31\u4F1A\u76F4\u63A5\u8FDE\u90AE\u7BB1\u62C9\u53D6\u6700\u8FD1\u7684\u90AE\u4EF6\u5E76\u751F\u6210\u5F85\u529E\u3002\u5BC6\u7801\u53EA\u4FDD\u5B58\u5728\u672C\u673A SQLite\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\uFF0C\u4E5F\u4E0D\u4F1A\u5199\u8FDB\u4EE3\u7801\u3002": 'After setting up the mailbox once, "Pull mail" connects directly and creates notes. The password is kept only in the local SQLite database \u2014 never uploaded, never in code.',
  "\u8BBE\u7F6E\u4E00\u6B21\u90AE\u7BB1\u540E\uFF0C\u70B9\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\u5C31\u80FD\u628A\u6700\u8FD1\u9700\u8981\u4F60\u5904\u7406\u7684\u90AE\u4EF6\u53D8\u6210\u4FBF\u7B7E\uFF1B\u4E5F\u53EF\u4EE5\u5148\u770B\u793A\u4F8B\u6570\u636E\u3002\u6240\u6709\u5185\u5BB9\u53EA\u4FDD\u5B58\u5728\u672C\u673A\uFF0C\u624B\u52A8\u4FEE\u6539\u4E0D\u4F1A\u88AB\u540E\u7EED\u62C9\u53D6\u8986\u76D6\u3002": 'Set up the mailbox once, then "Pull mail" turns recent emails that need you into notes; or start with demo data. Everything stays on this machine, and your manual edits are never overwritten by later pulls.',
  "\u8BBE\u7F6E\u90AE\u7BB1\u5730\u5740\u548C IMAP \u5E94\u7528\u4E13\u7528\u5BC6\u7801\u540E\uFF0C\u70B9\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\u5373\u53EF\u628A\u9700\u8981\u4F60\u5904\u7406\u7684\u90AE\u4EF6\u53D8\u6210\u4FBF\u7B7E\u3002\u6240\u6709\u5185\u5BB9\u53EA\u4FDD\u5B58\u5728\u672C\u673A\u3002": 'Enter the email address and IMAP app password, then click "Pull mail" to turn emails that need you into notes. Everything stays on this machine.',
  "\u4F7F\u7528\u9690\u5F0F TLS\uFF08993 \u7AEF\u53E3\u901A\u5E38\u52FE\u9009\uFF1B143 \u7AEF\u53E3\u8BF7\u53D6\u6D88\uFF09": "Use implicit TLS (usually on for port 993, off for 143)",
  "\u793A\u4F8B\u4FBF\u7B7E\u5DF2\u6E05\u7406": "Demo notes cleared",
  "\u793A\u4F8B\u4FBF\u7B7E\u5DF2\u751F\u6210\uFF0C\u53EF\u4EE5\u76F4\u63A5\u4F53\u9A8C": "Demo notes created \u2014 take a look",
  "\u793A\u4F8B\u6570\u636E": "Demo data",
  "\u8BD5\u8BD5\u5207\u6362\u72B6\u6001\u7B5B\u9009\uFF0C\u6216\u6E05\u7A7A\u641C\u7D22\u5173\u952E\u8BCD\u3002": "Try another status filter, or clear the search.",
  "\u9002\u5408\u7C98\u8D34\u5230\u5468\u62A5 / \u6587\u6863": "Paste-ready for weekly reports / docs",
  "\u6536\u5230\u7684\u90AE\u4EF6": "Received mail",
  "\u6536\u5230\u65F6\u95F4": "Received",
  "\u641C\u7D22\u4FBF\u7B7E": "Search notes",
  "\u641C\u7D22\u5907\u5FD8\u5F55": "Search memos",
  "\u968F\u624B\u8BB0\u70B9\u4EC0\u4E48\u2026": "Jot something down\u2026",
  "\u6DFB\u52A0\u8D26\u53F7": "Add account",
  "\u586B\u5B8C\u70B9\u8FD9\u91CC\u4FDD\u5B58": "Fill in the fields, then save here",
  "\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09": "Sync interval (minutes)",
  "\u9000\u51FA\u6279\u91CF": "Exit batch mode",
  "\u5B8C\u6210": "Done",
  "\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5728\u5173\u95ED\u540E\u4E0D\u4F1A\u4FDD\u7559": "Unsaved changes are lost when you close this",
  "\u672A\u914D\u7F6E\u90AE\u7BB1": "No mailbox configured",
  "\u672A\u8BBE\u7F6E": "Not set",
  "\u672A\u77E5": "Unknown",
  "\u672A\u77E5\u9519\u8BEF": "Unknown error",
  "\u6211\u8981\u505A\u7684\u4E8B": "What to do",
  "\u6211\u8981\u505A\u7684\u4E8B\uFF08\u4EFB\u52A1\u6807\u9898\uFF09": "What to do (task title)",
  "\u6821\u9A8C\u8BC1\u4E66\uFF08\u81EA\u7B7E\u540D\u8BC1\u4E66\u53EF\u53D6\u6D88\uFF0C\u4E0D\u63A8\u8350\uFF09": "Verify certificate (turn off only for self-signed certificates; not recommended)",
  "\u65B0\u5F85\u529E\u65F6\u5F39\u684C\u9762\u901A\u77E5": "Desktop notification for new notes",
  "\u65B0\u5EFA\u4FBF\u7B7E": "New note",
  "\u65B0\u589E {n} \u6761\u90AE\u4EF6\u5F85\u529E": "{n} new mail tasks",
  "\u4FEE\u6539\u540E\u7ACB\u5373\u751F\u6548\uFF1B\u672C\u63D2\u4EF6\u4E0D\u4FDD\u5B58\u90AE\u7BB1\u5BC6\u7801\u6216 API Key\u3002": "Takes effect immediately; this plugin stores no mailbox password or API key.",
  "\u4FEE\u6539\u72B6\u6001": "Change status",
  "\u9009\u62E9\u4FBF\u7B7E\uFF1A{title}": "Select note: {title}",
  "\u9009\u62E9\u989C\u8272": "Pick a color",
  "\u9009\u62E9\u72B6\u6001": "Pick a status",
  "\u5EF6\u671F\u4E00\u5929": "Postpone one day",
  "\u5EF6\u671F\u4E00\u5468": "Postpone one week",
  "\u989C\u8272": "Color",
  "\u989C\u8272\u5DF2\u66F4\u65B0": "Color updated",
  "\u989C\u8272\u5DF2\u9501\u5B9A": "Colors locked",
  "\u79FB\u9664": "Remove",
  "\u79FB\u9664\u8FD9\u4E2A\u8D26\u53F7\u540E\uFF0C\u4E0D\u4F1A\u518D\u62C9\u53D6\u5B83\u7684\u90AE\u4EF6\u3002\u786E\u5B9A\u79FB\u9664\uFF1F": "This account will no longer be pulled. Remove it?",
  "\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u8868\u793A\u4E0D\u4FEE\u6539": "Saved \u2014 leave blank to keep the current value",
  "\u5DF2\u4ECE\u90AE\u4EF6\u52A8\u6001\u4E2D\u79FB\u9664": "Removed from the mail feed",
  "\u5DF2\u65AD\u5F00\u90AE\u7BB1\u5E76\u6E05\u7A7A\u672C\u5730\u6570\u636E": "Mailbox disconnected and local data cleared",
  "\u5DF2\u5FFD\u7565\u672C\u6B21\u8FDB\u5C55\u63D0\u793A": "Progress prompt dismissed",
  "\u5DF2\u5FFD\u7565\u8FD9\u6761\u65B0\u8FDB\u5C55": "Update dismissed",
  "\u5DF2\u5C06 {n} \u5F20\u4FBF\u7B7E\u6539\u4E3A\u300C{status}\u300D": "Changed {n} notes to {status}",
  "\u5DF2\u6E05\u7406\u793A\u4F8B\u4FBF\u7B7E": "Demo notes cleared",
  "\u5DF2\u5220\u9664\u300C{title}\u300D": 'Deleted "{title}"',
  "\u5DF2\u5220\u9664\u7EBF\u7A0B": "Thread deleted",
  "\u5DF2\u8BC6\u522B": "Recognized",
  "\u5DF2\u624B\u52A8\u7F16\u8F91\uFF0C\u90AE\u4EF6\u5237\u65B0\u4E0D\u4F1A\u8986\u76D6": "Edited by you \u2014 mail refresh will not overwrite it",
  "\u5DF2\u6DFB\u52A0\u8D26\u53F7\uFF0C\u4E0B\u6B21\u540C\u6B65\u4F1A\u4E00\u8D77\u62C9\u53D6": "Account added \u2014 it will be pulled on the next sync",
  "\u5DF2\u8DF3\u8FC7": "Skipped",
  "\u5DF2\u540C\u6B65 {time}": "Synced {time}",
  "\u5DF2\u5B8C\u6210": "Done",
  "\u5DF2\u5B8C\u6210\uFF0C\u4FBF\u7B7E\u79FB\u5230\u4E0B\u65B9\u6298\u53E0\u5206\u7EC4": "Done \u2014 the note moved to the collapsed group below",
  "\u5DF2\u5B8C\u6210\u7EBF\u7A0B": "Completed thread",
  "\u5DF2\u79FB\u9664\u8D26\u53F7": "Account removed",
  "\u5DF2\u903E\u671F {days} \u5929": "{days} days overdue",
  "\u5DF2\u91CD\u65B0\u6FC0\u6D3B\u8BE5\u90AE\u4EF6\u7EBF\u7A0B": "Thread reactivated",
  "\u5E94\u7528": "Apply",
  "\u5E94\u7528\u4E13\u7528\u5BC6\u7801": "App password",
  "\u5E94\u7528\u4E13\u7528\u5BC6\u7801\uFF08\u6388\u6743\u7801\uFF09": "App password (authorization code)",
  "\u7528\u793A\u4F8B\u6570\u636E\u6F14\u793A": "Try with demo data",
  "\u4F18\u5148\u7EA7": "Priority",
  "\u4F18\u5148\u7EA7\uFF1A{level}": "Priority: {level}",
  "\u90AE\u4EF6": "Mail",
  "\u90AE\u4EF6\u4FBF\u7B7E": "Mail Notes",
  "\u90AE\u4EF6\u5F85\u529E": "Mail tasks",
  "\u90AE\u4EF6\u52A8\u6001": "Mail feed",
  "\u90AE\u4EF6\u5185\u5BB9\u603B\u7ED3": "Email recap",
  "\u90AE\u4EF6\u5168\u6587": "Full email",
  "\u90AE\u4EF6\u6761\u76EE": "Mail item",
  "\u90AE\u4EF6\u540C\u6B65\u5931\u8D25\uFF1A{error}": "Mail sync failed: {error}",
  "\u90AE\u4EF6\u6B63\u6587\u5DF2\u590D\u5236": "Email body copied",
  "\u90AE\u4EF6\u4E3B\u9898": "Subject",
  "\u90AE\u4EF6\u4E3B\u9898\uFF1A{subject}": "Subject: {subject}",
  "\u90AE\u7BB1 {email}": "Mailbox {email}",
  "\u90AE\u7BB1\u5730\u5740": "Email address",
  "\u90AE\u7BB1\u8FDE\u63A5\uFF08IMAP\uFF09": "Mailbox connection (IMAP)",
  "\u90AE\u7BB1\u4E0E\u8BC6\u522B\u8BBE\u7F6E": "Mailbox and detection settings",
  "\u6709\u65B0\u7684\u90AE\u4EF6\u8FDB\u5C55": "New progress on a mail task",
  "\u6709\u65B0\u8FDB\u5C55\u3002\u90AE\u4EF6\u5185\u5BB9\u4E0D\u4F1A\u8986\u76D6\u4F60\u624B\u52A8\u7F16\u8F91\u8FC7\u7684\u5B57\u6BB5\u3002": "New progress. Your edited fields will not be overwritten.",
  "\u6709\u65B0\u90AE\u4EF6\u751F\u6210\u5F85\u529E\u65F6\uFF0C\u5F39\u4E00\u6761\u7CFB\u7EDF\u901A\u77E5\uFF08\u9700\u8981\u6D4F\u89C8\u5668\u6388\u6743\uFF09": "Show a system notification when new tasks appear (requires browser permission)",
  "\u5728 DSH \u5185\u67E5\u770B\u90AE\u4EF6\u5168\u6587": "View the full email inside DSH",
  "\u5728\u90AE\u7BB1\u7F51\u9875\u7248\u8BBE\u7F6E\u91CC\u751F\u6210": "Generate it in the mailbox web settings",
  "\u5C55\u5F00\u4FBF\u7B7E\u533A": "Expand notes panel",
  "\u5C55\u5F00\u90AE\u4EF6\u52A8\u6001": "Expand mail feed",
  "\u6298\u53E0\u4FBF\u7B7E\u533A": "Collapse notes panel",
  "\u6298\u53E0\u90AE\u4EF6\u52A8\u6001": "Collapse mail feed",
  "\u8FD9\u5C01\u90AE\u4EF6\u8BB2\u4E86\u4EC0\u4E48\u3001\u6709\u54EA\u4E9B\u5173\u952E\u4FE1\u606F": "What this email says, and the key details",
  "\u8FD9\u4E2A\u5B57\u6BB5\u4F60\u624B\u52A8\u6539\u8FC7\uFF0C\u90AE\u4EF6\u5237\u65B0\u4E0D\u4F1A\u8986\u76D6": "You edited this field \u2014 mail refresh will not overwrite it",
  "\u6B63\u5728\u7B49\u5F85\u672C\u5730\u670D\u52A1\u2026": "Waiting for the local service\u2026",
  "\u672C\u5730\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u8FBE\uFF1A{error}": "Local service unreachable: {error}",
  "\u6B63\u5728\u52A0\u8F7D\u672C\u5730\u4FBF\u7B7E\u2026": "Loading local notes\u2026",
  "\u6B63\u5728\u62C9\u53D6\u2026": "Pulling\u2026",
  "\u53EA\u8BFB\u5C55\u793A\u5F53\u524D\u751F\u6548\u7684\u8272\u677F\u4E0E\u72B6\u6001\uFF1B\u9700\u8981\u81EA\u5B9A\u4E49\u65F6\u7F16\u8F91\u672C\u673A\u914D\u7F6E\u6587\u4EF6\u7684": "Read-only view of the active palette and statuses; edit this field in the local config to customize:",
  "\u53EA\u770B{color}\u8272": "Only {color}",
  "\u4E2D": "Medium",
  "\u91CD\u8BD5": "Retry",
  "\u91CD\u65B0\u6253\u5F00": "Reopen",
  "\u91CD\u65B0\u6FC0\u6D3B": "Reactivate",
  "\u72B6\u6001": "Status",
  "\u72B6\u6001\uFF1A{label}\uFF0C\u70B9\u51FB\u66F4\u65B0": "Status: {label} \u2014 click to update",
  "\u72B6\u6001\u7B5B\u9009": "Status filter",
  "\u72B6\u6001\u5DF2\u66F4\u65B0": "Status updated",
  "\u81EA\u52A8\u540C\u6B65": "Auto sync",
  "\u6700\u8FD1\u4E00\u6B21\u540C\u6B65\u4E2D\u5927\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u964D\u7EA7\u4E3A\u89C4\u5219\u6A21\u5F0F\uFF1B\u8BF7\u68C0\u67E5 API \u5730\u5740 / Key \u6216\u7A0D\u540E\u91CD\u8BD5": "The last sync fell back to rule mode because the LLM call failed; check the API URL / key or try again later",
  "\u6700\u5C0F 1 \u5206\u949F\u3002\u5F00\u542F\u81EA\u52A8\u540C\u6B65\u540E\u624D\u751F\u6548\u3002": "Minimum 1 minute. Only applies when auto sync is on.",
  "\u6700\u65B0\u8FDB\u5C55\uFF08{time}\uFF09": "Latest progress ({time})",
  "\u6700\u65B0\u8FDB\u5C55\uFF08{time}\uFF09\uFF1A{progress}": "Latest progress ({time}): {progress}",
  "\u6700\u65B0\u8FDB\u5C55\u5DF2\u8FFD\u52A0\u5230\u63CF\u8FF0": "Latest progress added to the description",
  "API \u5730\u5740\uFF08OpenAI \u517C\u5BB9\uFF09": "API URL (OpenAI-compatible)",
  "API Key \u53EA\u4FDD\u5B58\u5728\u672C\u673A SQLite\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002": "The API key is kept only in the local SQLite database and never uploaded.",
  "boardNoteColors / boardNoteStatuses \u5B57\u6BB5\u3002": "the boardNoteColors / boardNoteStatuses fields.",
  "IMAP \u670D\u52A1\u5668": "IMAP server",
  "\u8BF7\u6C42\u5931\u8D25\uFF08HTTP {status}\uFF09": "Request failed (HTTP {status})",
  "\u540C\u6B65\u672A\u5B8C\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5": "Sync did not finish \u2014 please try again shortly",
  "\u4E2D\u6587": "ZH",
  "\u622A\u6B62\u65F6\u95F4": "Due date",
  "\u5F53\u524D\u8BC6\u522B\u65B9\u5F0F\uFF1A{mode}\u3002": "Detection mode: {mode}.",
  "\u6570\u636E\u4ECD\u4FDD\u5B58\u5728\u672C\u673A\uFF0C\u6CA1\u6709\u4E22\u5931\u3002\u9519\u8BEF\u4FE1\u606F\uFF1A{error}": "Your data is still saved locally and was not lost. Error: {error}",
  "\u5DF2\u9009 {count} \u5F20": "{count} selected",
  "\u67E5\u770B\u90AE\u4EF6\u5168\u6587\uFF08\u5DF2\u8BC6\u522B\uFF0C\u6838\u5BF9\u4FBF\u7B7E\u5185\u5BB9\uFF09": "View full email (already parsed; double-check the note)",
  "\u67E5\u770B\u90AE\u4EF6\u5168\u6587\uFF08\u6838\u5BF9\u662F\u5426\u6709\u6F0F\u6389\u7684\u5F85\u529E\uFF09": "View full email (check for missed action items)",
  "\u90AE\u4EF6\u6B63\u6587": "Email body",
  "\u8FD9\u662F\u4E00\u5C01\u5BCC\u6587\u672C\u90AE\u4EF6\uFF08\u53EF\u80FD\u5305\u542B\u56FE\u7247\u6216\u56FE\u8868\uFF09\uFF0C\u5DF2\u6298\u53E0\uFF0C\u70B9\u51FB\u300C\u663E\u793A\u5168\u6587\u300D\u67E5\u770B\u5B8C\u6574\u5185\u5BB9\u3002": 'This is a rich-text email (it may contain images or charts). It is collapsed \u2014 click "Show full text" to view it in full.',
  "\u6536\u8D77": "Show less",
  "\u663E\u793A\u5168\u6587": "Show full text",
  "\u5168\u6587": "Full text",
  "\u5F85\u529E / \u8FDB\u884C\u4E2D\uFF08{n}\uFF09": "Open / In progress ({n})",
  "\u5DF2\u5B8C\u6210 \xB7 \u5F52\u6863\uFF08{n}\uFF09": "Done \xB7 Archived ({n})",
  "\u6CA1\u6709\u5F85\u529E\u6216\u8FDB\u884C\u4E2D\u7684\u4FBF\u7B7E": "No open or in-progress notes",
  "\u5DF2\u5B8C\u6210\u7684\u4FBF\u7B7E\u90FD\u5728\u300C\u5DF2\u5B8C\u6210 \xB7 \u5F52\u6863\u300D\u91CC\u3002": "All done notes are in Done \xB7 Archived.",
  "\u67E5\u770B\u5F52\u6863\uFF08{n}\uFF09": "View archive ({n})",
  "\u5F52\u6863\u91CC\u8FD8\u6CA1\u6709\u5DF2\u5B8C\u6210\u7684\u4FBF\u7B7E": "No done notes in the archive yet",
  "\u628A\u4FBF\u7B7E\u72B6\u6001\u8BBE\u4E3A\u300C\u5DF2\u5B8C\u6210\u300D\u540E\u4F1A\u81EA\u52A8\u6536\u8FDB\u8FD9\u91CC\u3002": "Set a note status to Done and it will be collected here automatically.",
  "\u67E5\u770B\u5F85\u529E / \u8FDB\u884C\u4E2D\uFF08{n}\uFF09": "View open / in progress ({n})"
};

// src/client/i18n-server.ts
var SERVER_EN = {
  // 同步 / 拉取
  "\u90AE\u7BB1\u540C\u6B65\u5931\u8D25": "Mailbox sync failed",
  "\u90AE\u7BB1\u8FDE\u63A5\u5931\u8D25": "Mailbox connection failed",
  "\u8FDE\u63A5\u5931\u8D25": "Connection failed",
  "\u540C\u6B65\u5DF2\u5728\u8FD0\u884C": "A sync is already running",
  "\u540C\u6B65\u8FDB\u884C\u4E2D": "Sync in progress",
  "\u5C1A\u672A\u914D\u7F6E\u90AE\u7BB1\uFF0C\u8BF7\u5230\u8BBE\u7F6E\u91CC\u586B\u5199 IMAP \u670D\u52A1\u5668\u3001\u7AEF\u53E3\u548C\u5E94\u7528\u4E13\u7528\u5BC6\u7801\u3002": "No mailbox configured \u2014 enter the IMAP server, port and app password in settings.",
  "\u90AE\u7BB1\u6388\u6743\u5931\u6548\uFF0C\u8BF7\u5230\u8BBE\u7F6E\u91CC\u91CD\u65B0\u586B\u5199\u5E94\u7528\u4E13\u7528\u5BC6\u7801\uFF08\u6388\u6743\u7801\uFF09": "Mailbox authorization expired \u2014 re-enter the app password (authorization code) in settings.",
  "\u90AE\u7BB1\u8FDE\u63A5\u52A0\u5BC6\u9A8C\u8BC1\u5931\u8D25\u3002\u6700\u5E38\u89C1\u539F\u56E0\uFF1A\u7535\u8111\u4E0A\u88C5\u4E86\u6740\u6BD2/\u7BA1\u5BB6\u7C7B\u8F6F\u4EF6\u62E6\u622A\u4E86\u8FDE\u63A5\uFF0C\u6216\u7CFB\u7EDF\u65F6\u95F4\u4E0D\u51C6\u3002\u8BF7\u5728\u8BBE\u7F6E\u91CC\u53D6\u6D88\u52FE\u9009\u300C\u6821\u9A8C\u8BC1\u4E66\u300D\u540E\u91CD\u8BD5\uFF1B\u7AEF\u53E3\u4E0E\u52A0\u5BC6\u65B9\u5F0F\u7A0B\u5E8F\u5DF2\u81EA\u52A8\u914D\u5BF9\uFF0C\u65E0\u9700\u624B\u52A8\u8C03\u6574\u3002": 'TLS verification failed. Usually a security suite is intercepting the connection or the system clock is off. Untick "Verify certificate" in settings and retry; ports and encryption are matched automatically.',
  "\u8FDE\u63A5\u4E0D\u4E0A\u90AE\u4EF6\u670D\u52A1\u5668\uFF0C\u8BF7\u68C0\u67E5\u670D\u52A1\u5668\u5730\u5740\u3001\u7AEF\u53E3\u548C\u7F51\u7EDC\uFF0C\u6216\u7A0D\u540E\u91CD\u8BD5": "Cannot reach the mail server \u2014 check the server address, port and network, or retry later.",
  "\u62C9\u53D6\u90AE\u4EF6\u8D85\u65F6\uFF08\u7B49\u5F85 60 \u79D2\uFF09\uFF0C\u53EF\u80FD\u6709\u8F83\u5927\u7684\u9644\u4EF6\u90AE\u4EF6\u3002\u8BF7\u7A0D\u540E\u91CD\u8BD5\uFF0C\u6216\u51CF\u5C0F\u300C\u62C9\u53D6\u8303\u56F4\uFF08\u5929\uFF09\u300D\u548C\u300C\u5355\u6B21\u4E0A\u9650\uFF08\u5C01\uFF09\u300D": "Fetching timed out after 60s \u2014 there may be large attachments. Retry later, or reduce the lookback window and per-pull limit.",
  "\u8BF7\u5148\u586B\u5199\u90AE\u7BB1\u5730\u5740\u3001IMAP \u670D\u52A1\u5668\u548C\u5E94\u7528\u4E13\u7528\u5BC6\u7801": "Enter the email address, IMAP server and app password first",
  // 邮件被跳过的原因
  "\u6279\u91CF/\u8BA2\u9605\u90AE\u4EF6\uFF08List-Unsubscribe\uFF09": "Bulk/subscription mail (List-Unsubscribe)",
  "\u6279\u91CF\u90AE\u4EF6\uFF08Precedence\uFF09": "Bulk mail (Precedence header)",
  "\u6536\u4EF6\u4EBA\u4E2D\u6CA1\u6709\u4F60\u672C\u4EBA": "You are not among the recipients",
  "\u672A\u53D1\u73B0\u660E\u786E\u7684\u884C\u52A8\u8981\u6C42": "No clear action request found",
  "\u7CFB\u7EDF/\u8425\u9500\u53D1\u4EF6\u4EBA": "System/marketing sender",
  "\u81EA\u52A8\u56DE\u590D/\u81EA\u52A8\u901A\u77E5": "Auto-reply/auto-notification",
  "\u8425\u9500/\u7CFB\u7EDF\u901A\u77E5\u4E3B\u9898": "Marketing/system notice subject",
  "\u90AE\u4EF6\u660E\u786E\u8BF4\u660E\u65E0\u9700\u56DE\u590D/\u4EC5\u4F9B\u53C2\u8003": "The email says no reply is needed",
  "\u7EBF\u7A0B\u5DF2\u5F52\u6863\uFF0C\u7B49\u5F85\u7528\u6237\u786E\u8BA4\u91CD\u65B0\u6FC0\u6D3B": "Thread archived \u2014 waiting for you to reactivate",
  "\u5F52\u6863\u7EBF\u7A0B\u7684\u65B0\u90AE\u4EF6\uFF08\u65E0\u884C\u52A8\u8981\u6C42\uFF0C\u4E0D\u91CD\u65B0\u6FC0\u6D3B\uFF09": "New mail on an archived thread (no action, not reactivated)",
  // 保存 / 校验
  "\u4F18\u5148\u7EA7\u65E0\u6548": "Invalid priority",
  "\u72B6\u6001\u65E0\u6548": "Invalid status",
  "\u4FBF\u7B7E\u4E0D\u5B58\u5728": "Note not found",
  "\u5907\u5FD8\u5F55\u4E0D\u5B58\u5728": "Memo not found",
  "\u4FBF\u7B7E\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A": "Note content cannot be empty",
  "\u6807\u9898\u4E0D\u80FD\u4E3A\u7A7A": "Title cannot be empty",
  "\u5F85\u529E\u9879\u4E0D\u5B58\u5728": "Task not found",
  "\u5F85\u786E\u8BA4\u9879\u4E0D\u5B58\u5728": "Pending item not found",
  "\u90AE\u4EF6\u8BB0\u5F55\u4E0D\u5B58\u5728": "Mail record not found",
  "\u622A\u6B62\u65F6\u95F4\u683C\u5F0F\u5FC5\u987B\u662F YYYY-MM-DD": "Deadline must be YYYY-MM-DD",
  "\u7F3A\u5C11\u8D26\u53F7 id": "Missing account id",
  "\u90AE\u7BB1\u5730\u5740\u548C IMAP \u670D\u52A1\u5668\u4E0D\u80FD\u4E3A\u7A7A": "Email address and IMAP server are required",
  "\u8BF7\u586B\u5199\u5E94\u7528\u4E13\u7528\u5BC6\u7801": "Enter the app password",
  "\u63A5\u53E3\u4E0D\u5B58\u5728": "Endpoint not found",
  "\u8BF7\u6C42\u4F53\u8FC7\u5927": "Request body too large",
  "\u8BF7\u6C42\u4F53\u5FC5\u987B\u662F JSON \u5BF9\u8C61": "Request body must be a JSON object",
  "\u8BF7\u6C42\u88AB\u62D2\u7EDD\uFF1A\u6765\u6E90\u6821\u9A8C\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u540E\u91CD\u8BD5": "Request rejected: origin check failed \u2014 refresh the page and retry",
  "\u8FD9\u5F20\u4FBF\u7B7E\u521A\u88AB\u5176\u4ED6\u7A97\u53E3\u6539\u8FC7\uFF0C\u8BF7\u5237\u65B0\u540E\u518D\u4FDD\u5B58": "This note was just changed in another window \u2014 refresh before saving",
  "\u8FD9\u5F20\u4FBF\u7B7E\u521A\u88AB\u5176\u4ED6\u7A97\u53E3\u6539\u8FC7\uFF0C\u8BF7\u5237\u65B0\u540E\u518D\u64CD\u4F5C": "This note was just changed in another window \u2014 refresh before continuing",
  // 大模型
  "\u5927\u6A21\u578B\u672A\u914D\u7F6E": "The LLM is not configured",
  "\u5927\u6A21\u578B\u8FD4\u56DE\u5185\u5BB9\u4E3A\u7A7A": "The LLM returned an empty response",
  "\u5927\u6A21\u578B\u672A\u8FD4\u56DE JSON \u5BF9\u8C61": "The LLM did not return a JSON object",
  "\u5927\u6A21\u578B\u8FD4\u56DE\u7ED3\u6784\u975E\u6CD5": "The LLM returned an unexpected structure"
};
function translateServer(message, lang) {
  if (lang === "zh") return message;
  return SERVER_EN[message] ?? message;
}

// src/client/i18n.ts
var current = readInitial();
var listeners = /* @__PURE__ */ new Set();
var bound = null;
var disposeBinding = null;
function readInitial() {
  try {
    const docLang = typeof document !== "undefined" ? document.documentElement?.lang || "" : "";
    const navLang = typeof navigator !== "undefined" ? navigator.languages?.[0] || navigator.language || "" : "";
    const raw = docLang || navLang;
    return /^zh/i.test(raw) ? "zh" : "en";
  } catch {
    return "en";
  }
}
function mapLocale(active) {
  return active && /^zh/i.test(active) ? "zh" : "en";
}
function subscribeLang(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function getLang() {
  return current;
}
function notify() {
  for (const listener of listeners) listener();
}
function bindLocale(locale2) {
  if (!locale2 || typeof locale2.register !== "function" || typeof locale2.bind !== "function") {
    return () => {
    };
  }
  if (disposeBinding) return disposeBinding;
  const ns = "mail-sticky-notes";
  const zhDict = {};
  for (const key of Object.keys(EN)) zhDict[key] = key;
  const t = locale2.bind(ns);
  bound = t;
  const sync = () => {
    const snapshot = typeof locale2.getSnapshot === "function" ? locale2.getSnapshot() : null;
    const next = mapLocale(snapshot?.active);
    if (next !== current) {
      current = next;
    }
    notify();
  };
  const unsub = typeof locale2.subscribe === "function" ? locale2.subscribe(sync) : null;
  let unregister = null;
  try {
    unregister = locale2.register(ns, { zh: zhDict, en: EN });
  } catch {
  }
  sync();
  disposeBinding = () => {
    if (typeof unsub === "function") unsub();
    if (typeof unregister === "function") unregister();
    bound = null;
    disposeBinding = null;
  };
  return disposeBinding;
}
function tr(zh) {
  if (bound) return bound(zh);
  return current === "en" ? EN[zh] ?? zh : zh;
}
function tf(template, vars) {
  if (bound) return bound(template, vars);
  const raw = current === "en" ? EN[template] ?? template : template;
  return raw.replace(/\{(\w+)\}/g, (match, key) => {
    const value = vars[key];
    return value === void 0 ? match : String(value);
  });
}
function trServer(message) {
  if (!message) return "";
  return translateServer(message, current);
}

// src/client/api.ts
var API = "/mail-sticky-notes/api";
var writeToken = "";
async function refreshToken() {
  try {
    const res = await fetch(`${API}/state`, {
      method: "GET",
      headers: { "content-type": "application/json" }
    });
    if (!res.ok) return;
    const data = await res.json();
    if (data.writeToken) writeToken = data.writeToken;
  } catch {
  }
}
async function request(path, init, timeoutMs = 2e4, allowRetry = true) {
  const method = (init?.method || "GET").toUpperCase();
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API}${path}`, {
      ...init,
      headers: {
        "content-type": "application/json",
        ...method === "GET" ? {} : writeToken ? { "x-msn-token": writeToken } : {},
        ...init?.headers || {}
      },
      signal: controller.signal
    });
    if (res.status === 403 && allowRetry) {
      const payload = await res.clone().json().catch(() => null);
      if (payload?.code === "csrf") {
        await refreshToken();
        return request(path, init, timeoutMs, false);
      }
    }
    return res;
  } finally {
    window.clearTimeout(timer);
  }
}
async function read(res) {
  const text = await res.text();
  let payload = {};
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { error: text.slice(0, 300) };
    }
  }
  if (!res.ok) {
    const body = payload;
    const message = trServer(body.error || body.message) || tf("\u8BF7\u6C42\u5931\u8D25\uFF08HTTP {status}\uFF09", { status: res.status });
    const error = new Error(message);
    error.status = res.status;
    error.code = body.code;
    error.state = body.state;
    throw error;
  }
  return payload;
}
async function getState(rev) {
  const query = typeof rev === "number" ? `?rev=${rev}` : "";
  const data = await read(
    await request(`/state${query}`, { method: "GET" }, 12e3)
  );
  if (data.unchanged) return null;
  if (data.writeToken) writeToken = data.writeToken;
  return data;
}
async function saveConfig(patch) {
  const data = await read(
    await request("/config", { method: "POST", body: JSON.stringify(patch) })
  );
  return data.state;
}
async function testConfig(patch) {
  return read(await request("/config/test", { method: "POST", body: JSON.stringify(patch) }, 35e3));
}
async function syncNow() {
  const data = await read(
    await request("/sync", { method: "POST", body: "{}" }, 6e4)
  );
  return data.result ?? {
    ok: false,
    fetched: 0,
    created: 0,
    updated: 0,
    skipped: 0,
    pending: 0,
    remaining: 0,
    error: trServer(data.message) || tr("\u540C\u6B65\u672A\u5B8C\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")
  };
}
async function seedDemo() {
  const data = await read(
    await request("/demo", { method: "POST", body: JSON.stringify({ clear: false, lang: getLang() }) })
  );
  return data.state;
}
async function resetDemo() {
  const data = await read(
    await request("/reset-demo", { method: "POST", body: "{}" })
  );
  return data.state;
}
async function resetAccount() {
  const data = await read(
    await request("/reset-account", { method: "POST", body: "{}" })
  );
  return data.state;
}
async function addAccount(input) {
  const data = await read(
    await request("/accounts", { method: "POST", body: JSON.stringify({ action: "add", ...input }) })
  );
  return data.state;
}
async function removeAccount(id) {
  const data = await read(
    await request("/accounts", { method: "POST", body: JSON.stringify({ action: "remove", id }) })
  );
  return data.state;
}
async function patchNote(id, patch, rev) {
  const data = await read(
    await request(`/notes/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify({ ...patch, rev })
    })
  );
  return data.state;
}
async function setStatus(id, status, rev) {
  const data = await read(
    await request(`/notes/${encodeURIComponent(id)}/status`, {
      method: "POST",
      body: JSON.stringify({ status, rev })
    })
  );
  return data.state;
}
async function deleteNote(id) {
  const data = await read(
    await request(`/notes/${encodeURIComponent(id)}/delete`, { method: "POST", body: "{}" })
  );
  return data.state;
}
async function restoreNote(id) {
  const data = await read(
    await request(`/notes/${encodeURIComponent(id)}/restore`, { method: "POST", body: "{}" })
  );
  return data.state;
}
async function adoptProgress(id) {
  const data = await read(
    await request(`/notes/${encodeURIComponent(id)}/adopt`, { method: "POST", body: "{}" })
  );
  return data.state;
}
async function dismissProgress(id) {
  const data = await read(
    await request(`/notes/${encodeURIComponent(id)}/dismiss-update`, { method: "POST", body: "{}" })
  );
  return data.state;
}
async function decidePending(id, action) {
  const data = await read(
    await request(`/pending/${encodeURIComponent(id)}/${action}`, {
      method: "POST",
      body: "{}"
    })
  );
  return data.state;
}
async function addBoardNote(input) {
  const data = await read(
    await request("/board-notes", { method: "POST", body: JSON.stringify(input) })
  );
  return data.state;
}
async function updateBoardNote(id, patch) {
  const data = await read(
    await request(`/board-notes/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(patch)
    })
  );
  return data.state;
}
async function deleteBoardNote(id) {
  const data = await read(
    await request(`/board-notes/${encodeURIComponent(id)}`, { method: "DELETE", body: "{}" })
  );
  return data.state;
}
async function deleteEmailLog(id) {
  const data = await read(
    await request(`/emails/${id}`, { method: "DELETE", body: "{}" })
  );
  return data.state;
}
function exportUrl(format) {
  return `${API}/export?format=${format}&lang=${getLang()}`;
}

// src/client/icons.tsx
var React = __toESM(require("react"));
function svgProps(size) {
  return {
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false
  };
}
function NoteIcon({ size = 18, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "M5 4h14a1 1 0 0 1 1 1v11l-4 4H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" }), /* @__PURE__ */ React.createElement("path", { d: "M16 20v-4h4M8 8h8M8 12h5" }));
}
function MailIcon({ size = 18, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }), /* @__PURE__ */ React.createElement("path", { d: "m3 7 9 6 9-6" }));
}
function SyncIcon({ size = 16, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "M20 11a8 8 0 0 0-13.7-5.7L3 8M3 4v4h4M4 13a8 8 0 0 0 13.7 5.7L21 16M21 20v-4h-4" }));
}
function SettingsIcon({ size = 16, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "3" }), /* @__PURE__ */ React.createElement("path", { d: "M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.09A1.7 1.7 0 0 0 8.94 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3v-4h.09A1.7 1.7 0 0 0 4.6 8.94a1.7 1.7 0 0 0-.34-1.88L4.2 7l2.83-2.83.06.06A1.7 1.7 0 0 0 8.97 4.6 1.7 1.7 0 0 0 10 3.04V3h4v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06L19.8 7l-.06.06a1.7 1.7 0 0 0-.34 1.88A1.7 1.7 0 0 0 20.96 10H21v4h-.09A1.7 1.7 0 0 0 19.4 15Z" }));
}
function SearchIcon({ size = 15, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("circle", { cx: "11", cy: "11", r: "7" }), /* @__PURE__ */ React.createElement("path", { d: "m20 20-3.2-3.2" }));
}
function PlusIcon({ size = 15, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "M12 5v14M5 12h14" }));
}
function CloseIcon({ size = 15, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "m6 6 12 12M18 6 6 18" }));
}
function CheckIcon({ size = 15, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "m5 12 4.5 4.5L19 7" }));
}
function ChevronIcon({ size = 15, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "m9 6 6 6-6 6" }));
}
function CollapseIcon({ size = 15, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "m14 7-5 5 5 5M20 4v16" }));
}
function ExpandIcon({ size = 15, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "m10 7 5 5-5 5M4 4v16" }));
}
function TrashIcon({ size = 15, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5" }));
}
function AlertIcon({ size = 16, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "M12 3 2.8 20h18.4L12 3Z" }), /* @__PURE__ */ React.createElement("path", { d: "M12 9v5M12 17h.01" }));
}
function WifiOffIcon({ size = 16, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "M2 3l20 18M8.5 8.5a7 7 0 0 1 9 1M5 12a11 11 0 0 1 3-2M2 8.5a16 16 0 0 1 4-2.2M12 20h.01M8.5 16a5 5 0 0 1 5-1.5M19 12a11 11 0 0 0-2-1.3" }));
}
function SparkIcon({ size = 16, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "m12 3 1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" }));
}
function DownloadIcon({ size = 15, className }) {
  return /* @__PURE__ */ React.createElement("svg", { ...svgProps(size), className }, /* @__PURE__ */ React.createElement("path", { d: "M12 3v12M7 10l5 5 5-5M4 21h16" }));
}

// src/shared/defaults.ts
var DEFAULT_BOARD_COLORS = [
  { key: "yellow", label: "\u9EC4", background: "#fff4b8", text: "#5c4a00" },
  { key: "blue", label: "\u84DD", background: "#d6e4ff", text: "#1c3f7d" },
  { key: "green", label: "\u7EFF", background: "#d8f0d2", text: "#235223" },
  { key: "purple", label: "\u7D2B", background: "#e7d6f5", text: "#4a2a66" },
  { key: "pink", label: "\u7C89", background: "#f8d9e6", text: "#6d2444" },
  { key: "gray", label: "\u7070", background: "#e9eaec", text: "#3d4147" }
];
var DEFAULT_BOARD_STATUSES = [
  { key: "todo", label: "\u5F85\u529E", tone: "neutral" },
  { key: "in_progress", label: "\u8FDB\u884C\u4E2D", tone: "brand" },
  { key: "done", label: "\u5DF2\u5B8C\u6210", tone: "success" }
];
var DEFAULT_BOARD_COLOR = DEFAULT_BOARD_COLORS[0].key;
var DEFAULT_BOARD_STATUS = DEFAULT_BOARD_STATUSES[0].key;

// src/client/components.tsx
var React2 = __toESM(require("react"));
var import_react = require("react");

// src/client/format.ts
function statusLabel(status) {
  return tr(STATUS_ZH[status] ?? status);
}
function priorityLabel(priority) {
  return tr(PRIORITY_ZH[priority] ?? priority);
}
var STATUS_ZH = {
  todo: "\u5F85\u529E",
  in_progress: "\u8FDB\u884C\u4E2D",
  done: "\u5DF2\u5B8C\u6210"
};
var PRIORITY_ZH = {
  high: "\u9AD8",
  medium: "\u4E2D",
  low: "\u4F4E"
};
function locale() {
  return getLang() === "en" ? "en-US" : "zh-CN";
}
function formatDate(value) {
  if (!value) return tr("\u672A\u8BBE\u7F6E");
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(locale(), { month: "2-digit", day: "2-digit" });
}
function formatDateTime(value) {
  if (!value) return "\u2014";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(locale(), {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function formatTime(value) {
  if (!value) return "\u2014";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" });
}

// src/client/components.tsx
function visibleDescription(note) {
  const desc = (note.description || "").trim();
  const title = (note.title || "").trim();
  if (!desc) return "";
  if (title && (desc === title || desc.startsWith(title))) {
    return desc.slice(title.length).replace(/^[\s，,。.、；;：:]+/, "").trim();
  }
  return desc;
}
function useDialogBehavior(onClose) {
  const ref = (0, import_react.useRef)(null);
  const closeRef = (0, import_react.useRef)(onClose);
  closeRef.current = onClose;
  (0, import_react.useEffect)(() => {
    const previouslyFocused = document.activeElement;
    const node = ref.current;
    node?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeRef.current();
        return;
      }
      if (event.key !== "Tab" || !node) return;
      const focusable = Array.from(
        node.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, []);
  return ref;
}
function looksLikeHtml(text) {
  const head = text.slice(0, 4e3);
  return /^\s*(?:<!doctype\s+html|<html\b|<body\b|<table\b|<style\b|<meta\b)/i.test(head) || /<(?:html|body|table|img)\b/i.test(head);
}
function buildMailDoc(html) {
  const responsive = `<style>
    img { max-width: 100% !important; height: auto !important; }
    table { max-width: 100% !important; }
    html, body { overflow-x: auto; }
  </style>`;
  if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `${responsive}</head>`);
  return html + responsive;
}
function HtmlMailFrame({ html }) {
  const frameRef = (0, import_react.useRef)(null);
  const [height, setHeight] = (0, import_react.useState)(360);
  const srcDoc = (0, import_react.useMemo)(() => buildMailDoc(html), [html]);
  const measure = () => {
    try {
      const doc = frameRef.current?.contentDocument;
      if (!doc) return;
      const next = Math.max(doc.documentElement?.scrollHeight || 0, doc.body?.scrollHeight || 0);
      if (next > 0) setHeight(Math.min(Math.max(next, 220), 4e3));
    } catch {
    }
  };
  (0, import_react.useEffect)(() => {
    measure();
  }, [srcDoc]);
  return /* @__PURE__ */ React2.createElement(
    "iframe",
    {
      ref: frameRef,
      className: "msn-mail-frame",
      title: tr("\u90AE\u4EF6\u6B63\u6587"),
      sandbox: "allow-same-origin",
      srcDoc,
      style: { height },
      onLoad: () => {
        measure();
        window.setTimeout(measure, 300);
      }
    }
  );
}
function MailBody({
  body,
  fallback,
  expanded
}) {
  const text = (body || fallback || "").trim();
  if (!text) {
    return /* @__PURE__ */ React2.createElement("div", { className: "msn-mail-detail msn-mail-empty" }, tr("\uFF08\u6CA1\u6709\u53EF\u663E\u793A\u7684\u6B63\u6587\uFF09"));
  }
  const isHtml = looksLikeHtml(text);
  if (!expanded) {
    if (isHtml) {
      return /* @__PURE__ */ React2.createElement("div", { className: "msn-mail-preview" }, tr("\u8FD9\u662F\u4E00\u5C01\u5BCC\u6587\u672C\u90AE\u4EF6\uFF08\u53EF\u80FD\u5305\u542B\u56FE\u7247\u6216\u56FE\u8868\uFF09\uFF0C\u5DF2\u6298\u53E0\uFF0C\u70B9\u51FB\u300C\u663E\u793A\u5168\u6587\u300D\u67E5\u770B\u5B8C\u6574\u5185\u5BB9\u3002"));
    }
    const preview = text.length > 320 ? `${text.slice(0, 320).trimEnd()}\u2026` : text;
    return /* @__PURE__ */ React2.createElement("div", { className: "msn-mail-preview msn-mail-preview-text" }, preview);
  }
  if (isHtml) return /* @__PURE__ */ React2.createElement(HtmlMailFrame, { html: text });
  return /* @__PURE__ */ React2.createElement("div", { className: "msn-mail-detail" }, text);
}
function MailDetailDialog({
  note,
  onClose,
  onToast
}) {
  const dialogRef = useDialogBehavior(onClose);
  const [expanded, setExpanded] = (0, import_react.useState)(false);
  const desc = visibleDescription(note);
  const body = (note.emailText || "").trim();
  const fallbackBody = note.summary && note.summary !== desc ? note.summary : "";
  const hasBody = Boolean(body || fallbackBody);
  const showDesc = Boolean(desc) && !(body && (body === desc || body.includes(desc)));
  return /* @__PURE__ */ React2.createElement("div", { className: "msn-overlay", onMouseDown: (event) => {
    if (event.target === event.currentTarget) onClose();
  } }, /* @__PURE__ */ React2.createElement("div", { ref: dialogRef, tabIndex: -1, className: "msn-dialog wide", role: "dialog", "aria-modal": "true", "aria-label": tr("\u4FBF\u7B7E\u4E0E\u90AE\u4EF6\u5168\u6587") }, /* @__PURE__ */ React2.createElement("div", { className: "msn-dialog-head" }, /* @__PURE__ */ React2.createElement("span", { className: "msn-brand-mark", style: { width: 34, height: 34 } }, /* @__PURE__ */ React2.createElement(MailIcon, { size: 18 })), /* @__PURE__ */ React2.createElement("div", { className: "msn-dialog-head-text" }, /* @__PURE__ */ React2.createElement("div", { className: "msn-dialog-title" }, note.title || note.emailSubject || tr("\u90AE\u4EF6\u6761\u76EE")), /* @__PURE__ */ React2.createElement("div", { className: "msn-dialog-sub" }, tr("\u4FBF\u7B7E\u4E0E\u90AE\u4EF6\u5168\u6587 \xB7 \u5728 DSH \u5185\u67E5\u770B \xB7 \u53EA\u8BFB"))), hasBody ? /* @__PURE__ */ React2.createElement(
    "button",
    {
      type: "button",
      className: "msn-btn small msn-detail-toggle",
      "aria-expanded": expanded,
      onClick: () => setExpanded((value) => !value)
    },
    expanded ? tr("\u6536\u8D77") : tr("\u663E\u793A\u5168\u6587")
  ) : null, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "msn-btn ghost small icon", onClick: onClose, "aria-label": tr("\u5173\u95ED\u8BE6\u60C5") }, /* @__PURE__ */ React2.createElement(CloseIcon, { size: 14 }))), /* @__PURE__ */ React2.createElement("div", { className: "msn-dialog-body" }, /* @__PURE__ */ React2.createElement("div", { className: "msn-detail-section" }, /* @__PURE__ */ React2.createElement("div", { className: "msn-detail-section-title" }, tr("\u4FBF\u7B7E\u5185\u5BB9")), /* @__PURE__ */ React2.createElement("div", { className: "msn-detail-meta" }, /* @__PURE__ */ React2.createElement("span", null, tr("\u72B6\u6001")), /* @__PURE__ */ React2.createElement("b", null, statusLabel(note.status)), /* @__PURE__ */ React2.createElement("span", null, tr("\u4F18\u5148\u7EA7")), /* @__PURE__ */ React2.createElement("b", null, priorityLabel(note.priority)), /* @__PURE__ */ React2.createElement("span", null, tr("\u53D1\u4EF6\u4EBA")), /* @__PURE__ */ React2.createElement("b", null, note.emailFromName ? `${note.emailFromName} <${note.emailFrom}>` : note.emailFrom || tr("\u672A\u77E5")), /* @__PURE__ */ React2.createElement("span", null, tr("\u90AE\u4EF6\u4E3B\u9898")), /* @__PURE__ */ React2.createElement("b", null, note.emailSubject || "\u2014"), /* @__PURE__ */ React2.createElement("span", null, tr("\u6536\u5230\u65F6\u95F4")), /* @__PURE__ */ React2.createElement("b", null, formatDateTime(note.emailDate)), note.deadline ? /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("span", null, tr("\u622A\u6B62")), /* @__PURE__ */ React2.createElement("b", null, note.deadline)) : null, note.messageId ? /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("span", null, "Message-ID"), /* @__PURE__ */ React2.createElement("b", null, note.messageId)) : null), /* @__PURE__ */ React2.createElement("div", { className: "msn-detail-block" }, /* @__PURE__ */ React2.createElement("span", { className: "msn-detail-block-label" }, tr("\u6211\u8981\u505A\u7684\u4E8B")), /* @__PURE__ */ React2.createElement("div", { className: "msn-detail-block-text" }, note.title || "\u2014")), showDesc ? /* @__PURE__ */ React2.createElement("div", { className: "msn-detail-block" }, /* @__PURE__ */ React2.createElement("span", { className: "msn-detail-block-label" }, tr("\u90AE\u4EF6\u5185\u5BB9\u603B\u7ED3")), /* @__PURE__ */ React2.createElement("div", { className: "msn-detail-block-text" }, desc)) : null, note.latestProgress ? /* @__PURE__ */ React2.createElement("div", { className: "msn-detail-block" }, /* @__PURE__ */ React2.createElement("span", { className: "msn-detail-block-label" }, tf("\u6700\u65B0\u8FDB\u5C55\uFF08{time}\uFF09", { time: formatDateTime(note.latestUpdateAt) })), /* @__PURE__ */ React2.createElement("div", { className: "msn-detail-block-text" }, note.latestProgress)) : null), /* @__PURE__ */ React2.createElement("div", { className: "msn-detail-section" }, /* @__PURE__ */ React2.createElement("div", { className: "msn-detail-section-title" }, tr("\u90AE\u4EF6\u5168\u6587")), /* @__PURE__ */ React2.createElement(MailBody, { body, fallback: fallbackBody, expanded }))), /* @__PURE__ */ React2.createElement("div", { className: "msn-dialog-foot" }, /* @__PURE__ */ React2.createElement(
    "button",
    {
      type: "button",
      className: "msn-btn small",
      onClick: async () => {
        try {
          const raw = note.emailText || note.summary || "";
          const plain = looksLikeHtml(raw) ? new DOMParser().parseFromString(raw, "text/html").body.textContent || raw : raw;
          await navigator.clipboard.writeText(plain);
          onToast(tr("\u90AE\u4EF6\u6B63\u6587\u5DF2\u590D\u5236"));
        } catch {
          onToast(tr("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9\u6587\u672C"), "error");
        }
      }
    },
    tr("\u590D\u5236\u6B63\u6587")
  ), /* @__PURE__ */ React2.createElement("span", { className: "spacer" }), /* @__PURE__ */ React2.createElement("button", { type: "button", className: "msn-btn small", onClick: onClose }, tr("\u5173\u95ED")))));
}

// src/client/styles.ts
var CSS = String.raw`
.msn-root {
  /* Map to the theme tokens actually provided by DSH (with legacy fallbacks). */
  --msn-bg: var(--dsw-alias-bg-base, #ffffff);
  --msn-panel: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-secondary, #f6f7f9));
  --msn-panel-2: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-tertiary, #eef0f3));
  --msn-card: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-elevated, #ffffff));
  --msn-line: var(--dsw-alias-border-l1, var(--dsw-alias-line, rgba(15, 23, 42, 0.12)));
  --msn-line-soft: var(--dsw-alias-border-l1, var(--dsw-alias-line-soft, rgba(15, 23, 42, 0.07)));
  --msn-text: var(--dsw-alias-label-primary, var(--dsw-alias-text, #1f2328));
  --msn-muted: var(--dsw-alias-label-secondary, var(--dsw-alias-fg-secondary, #6b7280));
  --msn-faint: var(--dsw-alias-state-idle-primary, var(--dsw-alias-fg-tertiary, #9ca3af));
  --msn-accent: var(--dsw-alias-brand-primary, var(--dsw-alias-brand, #4056d8));
  --msn-accent-soft: var(--dsw-alias-brand-soft, rgba(79, 110, 247, 0.12));
  --msn-danger: var(--dsw-alias-state-error-primary, #c53030);
  --msn-warn: var(--dsw-alias-state-warn-primary, #b7791f);
  --msn-ok: var(--dsw-alias-state-success-primary, #2f855a);
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 540px;
  overflow: hidden;
  background: var(--msn-bg);
  color: var(--msn-text);
  font-family: inherit;
  font-size: 13px;
  line-height: 1.5;
}
.msn-root *, .msn-root *::before, .msn-root *::after { box-sizing: border-box; }
.msn-root button, .msn-root input, .msn-root select, .msn-root textarea { font: inherit; color: inherit; }
.msn-root button { cursor: pointer; }
.msn-root :focus-visible { outline: 2px solid var(--msn-accent); outline-offset: 1px; }
.msn-active-icon { color: var(--dsw-alias-brand-primary, var(--dsw-alias-brand, #4f6ef7)); }

.msn-topbar {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 52px;
  padding: 0 14px;
  border-bottom: 1px solid var(--msn-line);
  background: var(--msn-bg);
}
.msn-brand { display: flex; align-items: center; gap: 9px; min-width: 0; flex: 0 1 auto; overflow: hidden; }
.msn-brand-mark {
  display: inline-flex; align-items: center; justify-content: center;
  width: 30px; height: 30px; border-radius: 9px;
  background: var(--msn-accent-soft); color: var(--msn-accent);
  flex: 0 0 auto;
}
.msn-brand-text { min-width: 0; overflow: hidden; }
.msn-brand-title { font-size: 14px; font-weight: 650; letter-spacing: .01em; white-space: nowrap; }
.msn-brand-sub { display: flex; align-items: center; gap: 6px; color: var(--msn-muted); font-size: 11px; white-space: nowrap; min-width: 0; overflow: hidden; }
.msn-topbar-spacer { flex: 1 1 auto; }
.msn-toolbar { display: flex; align-items: center; gap: 6px; }

.msn-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  height: 30px; padding: 0 10px; border-radius: 7px;
  border: 1px solid var(--msn-line);
  background: var(--msn-card); color: var(--msn-text);
  white-space: nowrap; transition: background .12s ease, border-color .12s ease, opacity .12s ease;
}
.msn-btn:hover { background: var(--msn-panel); }
.msn-btn:disabled { opacity: .5; cursor: not-allowed; }
.msn-btn.primary { background: var(--msn-accent); border-color: var(--msn-accent); color: #fff; }
.msn-btn.primary:hover { filter: brightness(1.05); }
.msn-btn.ghost { border-color: var(--msn-line); background: var(--msn-panel); }
.msn-btn.ghost:hover { background: var(--msn-panel-2); }
.msn-btn.danger { color: var(--msn-danger); }
.msn-btn.small { height: 26px; padding: 0 8px; font-size: 12px; }
.msn-btn.icon { width: 30px; padding: 0; }
.msn-btn.small.icon { width: 26px; }

.msn-status-pill {
  display: inline-flex; align-items: center; gap: 5px;
  height: 24px; padding: 0 8px; border-radius: 999px;
  background: var(--msn-panel); color: #4b5563;
  font-size: 11px; white-space: nowrap;
}
.msn-status-pill .dot { width: 6px; height: 6px; border-radius: 999px; background: var(--msn-faint); }
.msn-status-pill.ok .dot { background: var(--msn-ok); }
.msn-status-pill.warn .dot { background: var(--msn-warn); }
.msn-status-pill.off .dot { background: var(--msn-danger); }
.msn-lang-label { font-size: 11px; font-weight: 600; letter-spacing: 0.04em; }
.msn-mode-chip {
  display: inline-flex; align-items: center; gap: 4px;
  height: 21px; padding: 0 7px; border-radius: 6px;
  border: 1px solid var(--msn-line); color: var(--msn-muted); font-size: 11px;
  white-space: nowrap; min-width: 0; flex: 0 1 auto; overflow: hidden;
}
.msn-mode-chip-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.msn-mode-chip.rule { color: #8a5a10; border-color: rgba(183, 121, 31, .35); background: rgba(183, 121, 31, .10); }
.msn-mode-chip.ai { color: #2f4bbd; border-color: var(--msn-accent-soft); background: var(--msn-accent-soft); }

.msn-body { flex: 1 1 auto; display: flex; min-height: 0; overflow: hidden; }

/* 展开态的邮件动态栏是原来的两倍宽，方便看全较长的邮件主题和识别原因。 */
.msn-left {
  flex: 0 0 636px; width: 636px; min-width: 0;
  display: flex; flex-direction: column;
  border-right: 1px solid var(--msn-line);
  background: var(--dsw-specific-sidebar-fill, var(--msn-panel));
  transition: width .18s ease, flex-basis .18s ease;
}
.msn-left.closed { flex-basis: 44px; width: 44px; }
.msn-left.closed .msn-left-body, .msn-left.closed .msn-left-head-title { display: none; }
.msn-left-head {
  flex: 0 0 auto; display: flex; align-items: center; gap: 8px;
  min-height: 46px; padding: 8px 10px 8px 14px;
  border-bottom: 1px solid var(--msn-line-soft);
}
.msn-left-head-title { flex: 1 1 auto; min-width: 0; font-weight: 600; font-size: 12px; letter-spacing: .02em; color: var(--msn-muted); text-transform: uppercase; }
.msn-left-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 10px; }
.msn-left.closed .msn-left-body { display: none; }

.msn-section { margin-bottom: 14px; }
.msn-section-head {
  display: flex; align-items: center; gap: 6px;
  padding: 2px 4px 7px; color: var(--msn-muted);
  font-size: 11px; font-weight: 600; letter-spacing: .03em;
}
.msn-count {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 18px; height: 18px; padding: 0 5px; border-radius: 999px;
  background: var(--msn-panel-2); color: var(--msn-muted); font-size: 10px; font-weight: 600;
}
/* 方案乙：分区标题下的一行说明，解释流水列表的用途。 */
/* 可折叠分区标题（未生成待办的邮件）：整行可点，右侧显示展开/收起。 */
.msn-section-head.toggle {
  width: 100%; border: 0; background: transparent; cursor: pointer;
  font-family: inherit; text-align: left;
}
.msn-section-head.toggle:hover { color: var(--msn-text); }
.msn-section-caret { margin-left: auto; color: var(--msn-faint); font-size: 10px; font-weight: 500; }
.msn-section-hint {
  padding: 0 4px 6px; color: var(--msn-faint); font-size: 10px; line-height: 1.5;
}
.msn-left-empty {
  padding: 18px 12px; border: 1px dashed var(--msn-line); border-radius: 8px;
  color: var(--msn-muted); font-size: 12px; text-align: center; line-height: 1.7;
}
.msn-log-item {
  /* 每条记录：主体占满宽度；删除按钮绝对定位悬浮在右上角，不占布局空间。 */
  position: relative;
  width: 100%; margin-bottom: 2px; border-radius: 6px;
  border: 1px solid transparent; background: var(--msn-bg);
}
.msn-log-item:hover { background: var(--msn-card); border-color: var(--msn-line-soft); }
.msn-log-main {
  display: block; width: 100%; min-width: 0; text-align: left;
  padding: 6px 46px 6px 8px; border: 0; background: var(--msn-bg);
}
.msn-log-main:hover { background: var(--msn-card); }
.msn-log-top { display: flex; align-items: center; gap: 6px; min-width: 0; }
.msn-log-subject { flex: 1 1 auto; min-width: 0; font-size: 12px; font-weight: 550; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.msn-log-tag { flex: 0 0 auto; font-size: 10px; padding: 0 5px; border-radius: 4px; line-height: 17px; font-weight: 600; }
.msn-log-tag.action { color: #1f6b43; background: rgba(47, 133, 90, .12); }
.msn-log-tag.skip { color: #4b5563; background: var(--msn-panel-2); }
/* 第二行：发件人 · 时间 · 识别原因，固定显示两行，超出省略。 */
.msn-log-meta { display: flex; gap: 5px; color: var(--msn-faint); font-size: 10.5px; margin-top: 2px; overflow: hidden; white-space: nowrap; }
.msn-log-meta span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.msn-log-meta .msn-log-reason-inline { flex: 1 1 auto; min-width: 0; color: var(--msn-muted); }
/* 「全文」入口悬浮在右上角，紧挨删除按钮左侧：默认隐藏，整条 hover / 键盘聚焦时才出现。 */
.msn-log-full {
  position: absolute; top: 4px; right: 28px;
  height: 22px; padding: 0 6px; border-radius: 4px;
  font-size: 10px; line-height: 20px; color: var(--msn-muted);
  background: var(--msn-panel-2); border: 1px solid var(--msn-line-soft);
  opacity: 0; pointer-events: none; transition: opacity .12s ease;
}
/* 删除按钮悬浮在右上角：默认隐藏，整条 hover / 键盘聚焦时才出现，不占用任何行空间。 */
.msn-log-delete {
  position: absolute; top: 4px; right: 4px;
  width: 22px; height: 22px; padding: 0;
  opacity: 0; pointer-events: none; transition: opacity .12s ease;
}
.msn-log-item:hover .msn-log-full,
.msn-log-full:focus-visible,
.msn-log-item:hover .msn-log-delete,
.msn-log-delete:focus-visible { opacity: 1; pointer-events: auto; }
.msn-log-full:hover { color: var(--msn-text); border-color: var(--msn-line); }
/* 「已识别」邮件的全文按钮用与绿色「已识别」标签一致的强调色，两种状态一眼可分。 */
.msn-log-full.action { color: #1f6b43; background: rgba(47, 133, 90, .12); border-color: transparent; }
.msn-log-full.action:hover { background: rgba(47, 133, 90, .2); color: #165534; }
.msn-log-delete:hover { color: var(--msn-danger); }
/* hover 时把右上角的状态标签让位给删除按钮，避免重叠。 */
.msn-log-item:hover .msn-log-tag,
.msn-log-item:focus-within .msn-log-tag { visibility: hidden; }
.msn-log-reason { color: var(--msn-muted); font-size: 10.5px; margin-top: 3px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.msn-pending {
  padding: 10px; margin-bottom: 7px; border-radius: 8px;
  border: 1px solid rgba(183, 121, 31, .32); background: rgba(183, 121, 31, .06);
}
.msn-pending-title { font-size: 12px; font-weight: 600; margin-bottom: 2px; }
.msn-pending-meta { color: var(--msn-muted); font-size: 10.5px; margin-bottom: 5px; }
.msn-pending-text { color: var(--msn-text); font-size: 11.5px; margin-bottom: 8px; line-height: 1.55; }
.msn-pending-actions { display: flex; gap: 6px; }

.msn-notes { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; background: var(--msn-bg); }
.msn-notes-head {
  flex: 0 0 auto; display: flex; align-items: center; gap: 10px;
  padding: 9px 14px; border-bottom: 1px solid var(--msn-line-soft); min-height: 52px;
}
.msn-notes-head-content { flex: 1 1 auto; min-width: 0; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
/* 便签区顶部一排：给每组不同的浅色底，一眼分清「标题 / 筛选 / 搜索 / 操作」。 */
.msn-notes-title { font-size: 13px; font-weight: 650; white-space: nowrap; padding: 3px 10px; border-radius: 999px; background: #eef1fb; color: var(--msn-text); }
.msn-notes-title small { color: #4b5563; font-weight: 500; margin-left: 4px; }
.msn-notes-title-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.msn-filter { display: inline-flex; padding: 2px; border-radius: 7px; background: rgba(15, 23, 42, .06); gap: 1px; }
.msn-filter button {
  height: 24px; padding: 0 8px; border: 0; border-radius: 5px; background: transparent;
  color: #4b5563; font-size: 11.5px; white-space: nowrap;
}
.msn-filter button:hover { background: rgba(15, 23, 42, .09); }
/* 状态筛选选中项用浅绿底，和视图切换的浅蓝底区分开。 */
.msn-filter button.active { background: #d9f2e3; color: #1f6b43; font-weight: 600; box-shadow: 0 1px 2px rgba(15, 23, 42, .08); }
.msn-search {
  display: flex; align-items: center; gap: 5px; height: 28px; padding: 0 8px;
  border: 1px solid var(--msn-line); border-radius: 7px; background: rgba(15, 23, 42, .04);
  color: var(--msn-muted); min-width: 150px; flex: 0 1 210px;
}
/* 「批量操作」按钮：浅蓝底，和灰底的筛选/搜索区分；批量模式时让位给 primary 实色蓝。 */
.msn-notes-head-content > .msn-btn:not(.primary) { background: #d6e4ff; border-color: #b8cff5; color: #1c3f7d; }
.msn-notes-head-content > .msn-btn:not(.primary):hover { background: #c7dbff; }
.msn-search input { flex: 1 1 auto; min-width: 0; border: 0; outline: 0; background: transparent; font-size: 12px; }
.msn-search input::placeholder { color: var(--msn-faint); }
.msn-notes-spacer { flex: 1 1 auto; }

.msn-banners { flex: 0 0 auto; }
.msn-banner {
  display: flex; align-items: center; gap: 7px;
  padding: 7px 14px; border-bottom: 1px solid var(--msn-line-soft);
  font-size: 11.5px; color: var(--msn-muted); background: var(--msn-panel);
}
.msn-banner .msn-banner-text { flex: 1 1 auto; min-width: 0; }
.msn-banner.warn { color: var(--msn-warn); background: rgba(183, 121, 31, .07); }
.msn-banner.offline { color: var(--msn-danger); background: rgba(214, 69, 69, .06); }
.msn-banner.error { color: var(--msn-danger); background: rgba(214, 69, 69, .05); }

.msn-notes-main { flex: 1 1 auto; min-height: 0; overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain; padding: 14px; }
.msn-grid {
  display: grid; gap: 12px; align-items: start;
  /* 主区会随左右栏伸缩，宽度不足时自动降列，避免卡片被挤成细条。 */
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
}
/* 备忘录：错落排列（按列数自适应，卡片高度不同也能错开）；只用在新板砖布局，不影响邮件便签的 .msn-grid。 */
.msn-board-masonry { column-gap: 12px; }
.msn-board-masonry .msn-board-card {
  display: flex; width: 100%; box-sizing: border-box;
  margin: 0 0 12px; break-inside: avoid; -webkit-column-break-inside: avoid; page-break-inside: avoid;
}

.msn-card {
  position: relative; min-width: 0; border-radius: 10px;
  border: 1px solid rgba(15, 23, 42, .10); border-top: 3px solid rgba(15, 23, 42, .10);
  background: var(--msn-card);
  box-shadow: 0 2px 6px rgba(15, 23, 42, .07);
  transition: box-shadow .15s ease, border-color .15s ease, transform .15s ease;
}
.msn-card:hover { box-shadow: 0 6px 18px rgba(15, 23, 42, .13); }
/* 优先级色条沿用备忘录 6 色板的柔和背景色（粉 / 黄 / 灰），不再引入新的主色。 */
.msn-card.priority-high { border-top-color: #f8d9e6; }
.msn-card.priority-medium { border-top-color: #fff4b8; }
.msn-card.priority-low { border-top-color: #e9eaec; }
.msn-card.flash { animation: msn-flash 2s ease; }
@keyframes msn-flash {
  0% { box-shadow: 0 0 0 0 rgba(79, 110, 247, .34); border-color: var(--msn-accent); }
  35% { box-shadow: 0 0 0 4px rgba(79, 110, 247, .14); border-color: var(--msn-accent); }
  100% { box-shadow: 0 1px 2px rgba(15, 23, 42, .04); }
}
.msn-card.focused { border-color: var(--msn-accent); box-shadow: 0 0 0 2px var(--msn-accent-soft); }
.msn-card.batch { cursor: default; }
.msn-card.selected { border-color: var(--msn-accent); box-shadow: 0 0 0 2px var(--msn-accent-soft); }
.msn-card-check { flex: 0 0 auto; width: 15px; height: 15px; margin: 2px 1px 0 0; accent-color: var(--msn-accent); }
.msn-card-flags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px; }
.msn-priority-tag {
  display: inline-flex; align-items: center; height: 18px; padding: 0 6px; border-radius: 5px;
  font-size: 10px; font-weight: 650; border: 1px solid transparent;
}
.msn-priority-tag.high { color: #b02a5b; background: #f8d9e6; border-color: rgba(176, 42, 91, .25); }
.msn-priority-tag.medium { color: #8a6a00; background: #fff4b8; border-color: rgba(138, 106, 0, .22); }
.msn-priority-tag.low { color: #4b5563; background: #eef0f3; border-color: rgba(75, 85, 99, .18); }
.msn-overdue-tag {
  display: inline-flex; align-items: center; height: 18px; padding: 0 6px; border-radius: 5px;
  font-size: 10px; font-weight: 650; color: #b52d2d; background: rgba(214, 69, 69, .10);
  border: 1px solid rgba(214, 69, 69, .28);
}
.msn-postpone-row { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 3px; min-width: 0; }
.msn-postpone-row .msn-btn { flex: 0 1 auto; min-width: 0; padding: 0 7px; font-size: 11px; }
.msn-batch-bar {
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap; flex: 0 0 auto;
  margin: 0 14px 8px; padding: 7px 10px; border-radius: 8px;
  background: var(--msn-accent-soft); color: var(--msn-text); font-size: 11.5px;
}
.msn-card.done { opacity: .78; }
.msn-card.done .msn-card-title { text-decoration: line-through; color: var(--msn-muted); }
.msn-card-main { padding: 10px 11px 9px; }
.msn-card-top { display: flex; align-items: flex-start; gap: 7px; }
.msn-card-title {
  flex: 1 1 auto; min-width: 0; border: 0; outline: 0; padding: 1px 2px; margin: -1px -2px;
  border-radius: 4px; background: transparent; font-size: 14px; font-weight: 700; line-height: 1.45;
  /* 标题是「我要做的事」：允许折行，最多显示两行；更长的内容在框内滚动，不撑高卡片。 */
  display: block; max-height: calc(1.45em * 2 + 3px); overflow-y: auto; overflow-x: hidden;
  white-space: pre-wrap; overflow-wrap: anywhere; resize: none; font-family: inherit;
  scrollbar-width: thin;
}
.msn-card-title:focus { background: var(--msn-panel); box-shadow: 0 0 0 1px var(--msn-line); white-space: normal; }
.msn-card-title.manual { border-bottom: 1px dashed var(--msn-accent); }
/* 状态徽标对齐备忘录的 tone 配色：neutral/brand/success 背景与 6 色板文字色，不再用主题强调色。 */
.msn-card-status {
  flex: 0 0 auto; height: 21px; border-radius: 999px; padding: 0 7px;
  border: 1px solid rgba(15, 23, 42, .10); background: rgba(15, 23, 42, .10); font-size: 10.5px; font-weight: 650;
}
.msn-card-status.todo { color: #3d4147; }
.msn-card-status.in_progress { color: #1c3f7d; background: rgba(37, 99, 235, .20); }
.msn-card-status.done { color: #235223; background: rgba(21, 128, 61, .22); }
.msn-card-desc {
  margin: 6px 0 0; color: var(--msn-muted); font-size: 11.5px; line-height: 1.55;
  display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
}
/* 展开后编辑区里已有可编辑的描述框，卡片上的静态描述隐藏，避免同一段文字显示两遍。 */
.msn-card.expanded .msn-card-desc { display: none; }
.msn-card-link-row { display: flex; align-items: center; margin-top: 8px; }
/* 操作入口强调色改用备忘录蓝色板，不再用主题蓝。 */
.msn-card-mail-link {
  display: inline-flex; align-items: center; gap: 4px; padding: 2px 6px;
  border: 1px solid rgba(28, 63, 125, .22); border-radius: 5px; background: #d6e4ff;
  color: #1c3f7d; font-size: 10.5px; font-weight: 550; cursor: pointer;
}
.msn-card-mail-link:hover { border-color: #1c3f7d; }
/* 元信息区：来源发件人 > 邮件主题 > 时间，用 6 色板文字色形成三级弱化层级。 */
.msn-card-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; margin-top: 8px; color: #3d4147; font-size: 10.5px; line-height: 1.4; }
.msn-meta-item { display: inline-flex; align-items: center; gap: 3px; min-width: 0; max-width: 100%; }
.msn-meta-item span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.msn-meta-sender { font-weight: 650; color: #1c3f7d; }
/* 邮件主题做成浅底小标签，和上方的粗体标题（我要做的事）从底色、字号上分开：
   标题 14px/700 无底色，主题 11px/500 浅灰底圆角。 */
.msn-card-subject {
  display: inline-flex; align-items: center; gap: 4px; margin-top: 7px;
  width: fit-content; max-width: 100%; min-width: 0;
  padding: 2px 8px; border-radius: 999px;
  background: rgba(15, 23, 42, .07);
  color: var(--msn-muted); font-size: 11px; font-weight: 500; line-height: 1.5;
}
.msn-card-subject svg { flex: 0 0 auto; color: var(--msn-faint); }
.msn-card-subject-text {
  min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.msn-meta-subject { color: #3d4147; opacity: .78; }
.msn-meta-time { color: #3d4147; opacity: .6; flex: 0 0 auto; }
.msn-sender-dot {
  display: inline-flex; align-items: center; justify-content: center;
  width: 15px; height: 15px; border-radius: 999px; background: var(--msn-panel-2);
  color: var(--msn-muted); font-size: 9px; font-weight: 700; flex: 0 0 auto;
}
.msn-deadline {
  display: inline-flex; align-items: center; gap: 3px; padding: 0 5px; height: 19px;
  border-radius: 5px; background: var(--msn-panel); color: #4b5563; font-size: 10.5px;
}
.msn-deadline.past { color: #b52d2d; background: rgba(214, 69, 69, .10); }
.msn-deadline.today { color: var(--dsw-alias-state-warn-primary, #b45309); background: rgba(217, 154, 43, .12); }
.msn-deadline.soon { color: #8a5a10; }
.msn-manual-chip {
  display: inline-flex; align-items: center; gap: 3px; height: 18px; padding: 0 5px;
  border-radius: 4px; background: var(--msn-accent-soft); color: #2f4bbd; font-size: 10px;
}
.msn-update-bar {
  display: flex; align-items: flex-start; gap: 6px; margin-top: 8px; padding: 6px 7px;
  border-radius: 6px; border: 1px solid rgba(183, 121, 31, .3); background: rgba(183, 121, 31, .07);
  color: #8a5a10; font-size: 11px; line-height: 1.45;
}
.msn-update-bar .msn-update-actions { display: flex; gap: 5px; margin-top: 5px; flex-wrap: wrap; }
.msn-card-foot { display: flex; align-items: center; gap: 4px; padding: 5px 8px; border-top: 1px solid var(--msn-line-soft); }
.msn-card-foot .spacer { flex: 1 1 auto; }
.msn-card-icons { display: flex; gap: 2px; }

.msn-editor { padding: 0 11px 10px; }
.msn-editor-grid { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 8px; }
.msn-field { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.msn-field.full { grid-column: 1 / -1; }
.msn-label { color: var(--msn-muted); font-size: 10px; display: flex; align-items: center; gap: 3px; }
.msn-label .manual-mark { color: var(--msn-accent); }
.msn-input, .msn-select, .msn-textarea {
  width: 100%; min-width: 0; border: 1px solid var(--msn-line); border-radius: 6px;
  background: var(--msn-bg); padding: 5px 7px; font-size: 11.5px; outline: none;
}
.msn-input:focus, .msn-select:focus, .msn-textarea:focus { border-color: var(--msn-accent); box-shadow: 0 0 0 2px var(--msn-accent-soft); }
.msn-textarea { min-height: 62px; resize: vertical; line-height: 1.5; }
.msn-input.manual, .msn-select.manual, .msn-textarea.manual { border-style: dashed; border-color: var(--msn-accent); }

.msn-inline-progress {
  margin: 0 11px 10px; padding: 7px 9px; border-radius: 6px;
  background: rgba(183, 121, 31, .07); border: 1px solid rgba(183, 121, 31, .3);
  color: var(--msn-warn); font-size: 10.5px; line-height: 1.5; white-space: pre-wrap;
}

.msn-done-wrap { margin-top: 18px; border-top: 1px solid var(--msn-line); padding-top: 10px; }
.msn-done summary {
  display: flex; align-items: center; gap: 7px; width: 100%;
  padding: 5px 4px; cursor: pointer; color: var(--msn-muted); font-size: 12px; font-weight: 600;
  list-style: none; user-select: none;
}
.msn-done summary::-webkit-details-marker { display: none; }
.msn-done summary .chev { transition: transform .15s ease; display: inline-flex; }
.msn-done[open] summary .chev { transform: rotate(90deg); }
.msn-done .msn-grid { margin-top: 10px; }

.msn-empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  min-height: 280px; padding: 32px 20px; margin: 10px; border: 1px dashed var(--msn-line);
  border-radius: 12px; color: var(--msn-muted); text-align: center; gap: 8px;
}
.msn-empty-mark {
  display: inline-flex; align-items: center; justify-content: center;
  width: 48px; height: 48px; border-radius: 14px; background: var(--msn-accent-soft);
  color: var(--msn-accent); margin-bottom: 2px;
}
.msn-empty-title { color: var(--msn-text); font-size: 14px; font-weight: 650; }
.msn-empty-text { max-width: 430px; font-size: 12px; line-height: 1.7; }
.msn-empty-actions { display: flex; gap: 8px; margin-top: 6px; flex-wrap: wrap; justify-content: center; }

.msn-overlay {
  position: absolute; inset: 0; z-index: 40; display: flex; align-items: center; justify-content: center;
  padding: 16px; background: rgba(15, 23, 42, .34); backdrop-filter: blur(2px);
  /* 遮罩层本身可滚动：万一面板非常矮，弹窗仍能被完整滚动查看，不会把按钮栏裁掉。 */
  overflow-y: auto;
}
.msn-dialog {
  /* 高度相对于便签面板（遮罩层 inset:0 即面板大小），而不是浏览器窗口。
     侧边栏常比窗口矮得多，用 86vh 会让弹窗比面板还高、被 overflow:hidden 裁掉。 */
  width: min(620px, 100%); max-height: calc(100% - 16px); margin: auto; display: flex; flex-direction: column;
  background: var(--msn-card); border: 1px solid var(--msn-line); border-radius: 14px;
  box-shadow: 0 24px 60px rgba(15, 23, 42, .25); overflow: hidden;
}
.msn-dialog.wide { width: min(720px, 100%); }
/* ConfigForm 渲染的 <form> 夹在 dialog 与 body/foot 之间。它必须成为一个能收缩的
   flex 列（flex:1 1 auto + min-height:0），否则会按内容全高撑开，把底部按钮栏顶出
   dialog 的 overflow:hidden 之外，导致「保存按钮看不见、也无法下滑」。 */
.msn-dialog > form { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; }
.msn-dialog-head { display: flex; align-items: flex-start; gap: 10px; padding: 16px 18px 10px; flex: 0 0 auto; }
.msn-dialog-head-text { flex: 1 1 auto; min-width: 0; }
.msn-dialog-title { font-size: 16px; font-weight: 700; }
.msn-dialog-sub { color: var(--msn-muted); font-size: 11.5px; margin-top: 3px; line-height: 1.6; }
/* 内容区必须能收缩到比自身内容更矮（min-height:0），否则表单变高时会把底部按钮栏
   顶出可视区、被 dialog 的 overflow:hidden 裁掉，出现「看不见保存按钮」的问题。 */
.msn-dialog-body { padding: 4px 18px 14px; overflow-y: auto; flex: 1 1 auto; min-height: 0; }
.msn-dialog-foot { display: flex; align-items: center; gap: 8px; padding: 12px 18px; border-top: 1px solid var(--msn-line-soft); flex: 0 0 auto; flex-wrap: wrap; }
.msn-dialog-foot .spacer { flex: 1 1 auto; }
.msn-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.msn-form-grid .full { grid-column: 1 / -1; }
.msn-form-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.msn-form-field label { color: var(--msn-muted); font-size: 11px; font-weight: 550; }
.msn-form-field .hint { color: var(--msn-faint); font-size: 10px; line-height: 1.5; }
.msn-form-field input, .msn-form-field select {
  width: 100%; height: 32px; border: 1px solid var(--msn-line); border-radius: 7px;
  background: var(--msn-bg); padding: 0 9px; outline: none; font-size: 12px;
}
.msn-form-field input:focus, .msn-form-field select:focus { border-color: var(--msn-accent); box-shadow: 0 0 0 2px var(--msn-accent-soft); }
.msn-form-section { margin: 12px 0 4px; padding-top: 10px; border-top: 1px solid var(--msn-line-soft); color: var(--msn-muted); font-size: 11px; font-weight: 650; }
/* 表单顶部的保存入口，作为窄面板下底栏被裁掉时的双保险。 */
.msn-save-inline { display: flex; align-items: center; gap: 10px; margin: 0 0 12px; padding: 8px 10px; border-radius: 8px; background: var(--msn-accent-soft); }
.msn-save-inline .msn-banner-text { font-size: 11px; }
.msn-test-result { margin-top: 8px; font-size: 11.5px; padding: 7px 9px; border-radius: 6px; }
.msn-test-result.ok { color: var(--msn-ok); background: rgba(47, 133, 90, .08); }
.msn-test-result.fail { color: var(--msn-danger); background: rgba(214, 69, 69, .08); }
.msn-toggle-row { display: flex; align-items: center; gap: 7px; font-size: 11.5px; color: var(--msn-muted); }

.msn-undo {
  display: flex; align-items: center; gap: 10px;
  padding: 8px 9px 8px 13px; border-radius: 9px; background: #1f2937; color: #fff;
  box-shadow: 0 10px 30px rgba(15, 23, 42, .25); font-size: 12px;
}
.msn-undo-stack {
  position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%); z-index: 50;
  display: flex; flex-direction: column; gap: 6px; max-width: calc(100% - 30px);
}
.msn-undo-stack .msn-undo { position: static; transform: none; max-width: none; }

.msn-crash {
  display: flex; flex-direction: column; align-items: flex-start; gap: 10px;
  height: 100%; padding: 28px; background: #ffffff; color: #1f2328;
}
.msn-crash-title { font-size: 15px; font-weight: 650; }
.msn-crash-text { max-width: 560px; color: #6b7280; font-size: 12.5px; word-break: break-word; }

.msn-card:focus-visible { outline: 2px solid var(--msn-accent); outline-offset: 2px; }
.msn-undo .grow { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.msn-undo button { color: #fff; border: 1px solid rgba(255, 255, 255, .45); background: rgba(255, 255, 255, .16); border-radius: 6px; height: 26px; padding: 0 9px; }
.msn-undo button:hover { background: rgba(255, 255, 255, .28); }

.msn-toast {
  position: absolute; right: 16px; bottom: 16px; z-index: 60; max-width: min(420px, calc(100% - 32px));
  padding: 9px 12px; border-radius: 9px; background: #1f2937; color: #fff; font-size: 12px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, .25);
}
.msn-toast.error { background: #9f2f2f; }
.msn-loading { display: flex; align-items: center; justify-content: center; gap: 8px; height: 100%; color: var(--msn-muted); font-size: 12px; }
.msn-spinner { width: 15px; height: 15px; border-radius: 999px; border: 2px solid var(--msn-line); border-top-color: var(--msn-accent); animation: msn-spin .8s linear infinite; }
.msn-spin { animation: msn-spin .8s linear infinite; }
@keyframes msn-spin { to { transform: rotate(360deg); } }
.msn-error-screen { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; gap: 10px; padding: 30px; text-align: center; color: var(--msn-muted); }
.msn-error-screen .title { color: var(--msn-text); font-size: 15px; font-weight: 650; }
.msn-error-screen .detail { max-width: 520px; font-size: 12px; line-height: 1.7; white-space: pre-wrap; }

.msn-detail-section { margin-bottom: 14px; }
.msn-detail-section-title {
  font-size: 12px; font-weight: 650; color: var(--msn-text); margin: 8px 0;
  padding-bottom: 5px; border-bottom: 1px solid var(--msn-line-soft);
}
.msn-detail-block { margin-bottom: 10px; }
.msn-detail-block-label { display: block; font-size: 10.5px; font-weight: 600; color: var(--msn-muted); margin-bottom: 3px; }
.msn-detail-block-text { font-size: 12px; line-height: 1.7; color: var(--msn-text); white-space: pre-wrap; word-break: break-word; }
.msn-mail-detail { white-space: pre-wrap; font-size: 12px; line-height: 1.7; color: var(--msn-text); max-height: 45vh; overflow-y: auto; padding: 10px; background: var(--msn-panel); border-radius: 7px; border: 1px solid var(--msn-line-soft); }
.msn-detail-meta { display: grid; grid-template-columns: auto 1fr; gap: 4px 10px; font-size: 11.5px; color: var(--msn-muted); margin-bottom: 10px; }
.msn-detail-meta b { color: var(--msn-text); font-weight: 500; word-break: break-all; }

.msn-left.closed .msn-left-head { justify-content: center; padding: 10px 6px; }
/* 折叠时唯一的「展开邮件动态」按钮：淡蓝色圆按钮 + 外圈光晕，
   让用户在窄栏上一眼就能看见并点开，同时不刺眼。 */
.msn-left.closed .msn-left-head > .msn-btn {
  width: 34px; height: 34px; border-radius: 999px;
  background: #cfe0ff; border-color: #b9d0ff; color: #25478f;
  box-shadow: 0 0 0 3px rgba(160, 190, 250, .28), 0 1px 4px rgba(15, 23, 42, .10);
}
.msn-left.closed .msn-left-head > .msn-btn:hover { background: #bfd5ff; }
.msn-left.closed .msn-left-head > .msn-btn svg { color: #25478f; }
/* 按钮下方竖排的「邮件」两字（窄栏里直着排，一眼看懂按钮用途）。 */
.msn-rail-label {
  writing-mode: vertical-rl; text-orientation: upright;
  font-size: 11px; font-weight: 650; letter-spacing: 2px;
  color: #3c5aa6; line-height: 1; user-select: none;
}
.msn-rail-count { font-size: 11px; font-weight: 700; color: var(--msn-muted); margin-top: 3px; }

/* ---------- 备忘录 ---------- */
/* 视图切换：借用 msn-filter 的胶囊外观，做成两段式 tab。 */
.msn-segmented { display: inline-flex; padding: 2px; border-radius: 7px; background: var(--msn-panel); gap: 1px; }
.msn-segmented button {
  height: 24px; padding: 0 10px; border: 0; border-radius: 5px; background: var(--msn-panel);
  color: #4b5563; font-size: 11.5px; white-space: nowrap;
}
.msn-segmented button:hover { background: var(--msn-panel-2); }
.msn-segmented button.active { background: var(--msn-card); color: var(--msn-text); box-shadow: 0 1px 2px rgba(15, 23, 42, .08); }
/* 便签区顶部的视图切换选中项用浅蓝底，和状态筛选的浅绿底一眼分开。 */
.msn-segmented.tab button.active { background: #d6e4ff; color: #1c3f7d; font-weight: 600; }
.msn-segmented button.tone-brand.active { color: var(--msn-accent); }
.msn-segmented button.tone-success.active { color: #1f7a4d; }
.msn-segmented button.tone-danger.active { color: #b03a3a; }
.msn-segmented button.tone-warn.active { color: #9a6a13; }

.msn-swatches { display: flex; gap: 8px; flex-wrap: wrap; }
.msn-swatch {
  width: 26px; height: 26px; border-radius: 7px; border: 1px solid rgba(15, 23, 42, .16);
  cursor: pointer; padding: 0; transition: transform .12s ease, box-shadow .12s ease;
}
.msn-swatch:hover { transform: translateY(-1px); }
.msn-swatch.active { box-shadow: 0 0 0 2px var(--msn-accent); border-color: transparent; }
.msn-swatch.small { width: 20px; height: 20px; border-radius: 5px; }

.msn-board { display: flex; flex-direction: column; gap: 12px; }
.msn-board-bar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.msn-board-views { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border-radius: 8px; background: var(--msn-panel); }
.msn-board-view {
  border: 0; border-radius: 6px; background: transparent; color: var(--msn-muted);
  font-size: 11.5px; padding: 4px 10px; cursor: pointer; font-family: inherit; white-space: nowrap;
}
.msn-board-view:hover { background: var(--msn-panel-2); color: var(--msn-text); }
.msn-board-view.active { background: var(--msn-card); color: var(--msn-text); font-weight: 650; box-shadow: 0 1px 2px rgba(15, 23, 42, .10); }
.msn-board-filters { display: inline-flex; align-items: center; gap: 6px; padding: 3px; border-radius: 8px; background: var(--msn-panel); }
.msn-board-filter {
  width: 18px; height: 18px; border-radius: 5px; border: 1px solid rgba(15, 23, 42, .16);
  padding: 0; cursor: pointer; transition: box-shadow .12s ease;
}
.msn-board-filter.active { box-shadow: 0 0 0 2px var(--msn-accent); }
.msn-board-filter.all {
  width: auto; height: 20px; padding: 0 7px; border-radius: 5px; border: 0;
  background: var(--msn-panel); color: #4b5563; font-size: 11px;
}
.msn-board-filter.all:hover { background: var(--msn-panel-2); }
.msn-board-filter.all.active { background: var(--msn-card); color: var(--msn-text); box-shadow: none; }
.msn-board-locked {
  display: inline-flex; align-items: center; height: 20px; padding: 0 7px;
  font-size: 11px; color: var(--msn-faint);
}

/* 设置弹窗里「备忘录」只读配置区块 */
.msn-settings-extra {
  margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--msn-border);
  display: flex; flex-direction: column; gap: 8px;
}
.msn-settings-extra-head { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
.msn-settings-extra-title { font-size: 12px; font-weight: 600; color: var(--msn-text); }
.msn-settings-extra-note { font-size: 10px; color: var(--msn-faint); flex: 1 1 220px; }
/* 多账号：一行一个账号，邮箱靠左、服务器与端口靠右。 */
.msn-account-list { display: flex; flex-direction: column; gap: 6px; margin: 8px 0; }
.msn-account-row { display: flex; align-items: center; gap: 8px; font-size: 12px; padding: 6px 8px; border: 1px solid var(--msn-border); border-radius: 8px; background: var(--msn-surface-soft); }
.msn-account-email { font-weight: 600; color: var(--msn-text); min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.msn-account-host { color: var(--msn-faint); font-size: 11px; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.msn-account-actions { display: flex; justify-content: flex-end; margin-top: 6px; }
.msn-settings-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.msn-settings-status { display: flex; gap: 6px; flex-wrap: wrap; }
.msn-settings-status-item {
  display: inline-flex; align-items: center; height: 20px; padding: 0 8px; border-radius: 999px;
  font-size: 11px; border: 1px solid var(--msn-border); color: var(--msn-muted);
  background: var(--msn-panel);
}
.msn-settings-status-item[data-tone='brand'] { color: #2f4bbd; border-color: rgba(79, 110, 247, .28); }
.msn-settings-status-item[data-tone='success'] { color: #1f6b43; border-color: rgba(47, 143, 98, .28); }
.msn-settings-status-item[data-tone='danger'] { color: #b52d2d; border-color: rgba(214, 69, 69, .28); }
.msn-settings-status-item[data-tone='warn'] { color: #8a5a10; border-color: rgba(154, 106, 19, .28); }
.msn-settings-hint { font-size: 10px; color: var(--msn-faint); }

.msn-board-card {
  position: relative; display: flex; flex-direction: column; gap: 6px;
  padding: 10px 11px 11px; border-radius: 10px; min-width: 0;
  border: 1px solid rgba(15, 23, 42, .10);
  box-shadow: 0 2px 6px rgba(15, 23, 42, .07);
  transition: box-shadow .15s ease, transform .15s ease;
}
.msn-board-card:hover { box-shadow: 0 6px 18px rgba(15, 23, 42, .13); }
.msn-board-card-top { display: flex; align-items: center; gap: 6px; }
.msn-board-status {
  height: 19px; padding: 0 8px; border-radius: 999px; border: 0; cursor: pointer;
  font-size: 10.5px; font-weight: 650; letter-spacing: .2px;
  background: rgba(15, 23, 42, .10); color: inherit;
}
.msn-board-status[data-tone='brand'] { background: rgba(37, 99, 235, .20); }
.msn-board-status[data-tone='success'] { background: rgba(21, 128, 61, .22); }
.msn-board-status[data-tone='danger'] { background: rgba(190, 40, 40, .20); }
.msn-board-status[data-tone='warn'] { background: rgba(180, 120, 20, .22); }
.msn-board-status:hover { filter: brightness(.95); }
.msn-board-tools { margin-left: auto; display: inline-flex; gap: 2px; opacity: .45; transition: opacity .15s ease; }
.msn-board-card:hover .msn-board-tools, .msn-board-card:focus-within .msn-board-tools { opacity: 1; }
.msn-board-tool {
  width: 21px; height: 21px; display: inline-flex; align-items: center; justify-content: center;
  border: 0; border-radius: 5px; background: var(--msn-panel); color: inherit; cursor: pointer; padding: 0;
}
.msn-board-tool:hover { background: var(--msn-panel-2); }
.msn-board-tool:disabled { cursor: default; opacity: .5; }
.msn-board-dot { width: 11px; height: 11px; border-radius: 3px; border: 1px solid rgba(15, 23, 42, .22); display: block; }

.msn-board-picker {
  display: flex; gap: 6px; flex-wrap: wrap; padding: 6px;
  border-radius: 7px; background: rgba(255, 255, 255, .55);
  border: 1px solid rgba(15, 23, 42, .10);
}
.msn-board-picker.column { flex-direction: column; gap: 2px; }
.msn-board-pick-item {
  text-align: left; border: 0; border-radius: 5px; background: var(--msn-panel);
  color: inherit; font-size: 11.5px; padding: 4px 8px; cursor: pointer;
}
.msn-board-pick-item:hover { background: var(--msn-panel-2); }
.msn-board-pick-item.active { background: var(--msn-accent-soft); color: var(--msn-accent); font-weight: 650; }

/* 内容始终完整显示（不截断）；点击内容直接进入行内编辑。 */
.msn-board-content {
  display: block; width: 100%; box-sizing: border-box; overflow: visible;
  text-align: left; border: 0; background: var(--msn-bg); padding: 4px 6px; border-radius: 5px;
  color: inherit; font-size: 12.5px; line-height: 1.55; white-space: pre-wrap;
  word-break: break-word; cursor: text; font-family: inherit;
}
.msn-board-content:hover { box-shadow: inset 0 0 0 1px rgba(37, 99, 235, .35); }
.msn-board-editor { display: flex; flex-direction: column; gap: 6px; }
.msn-board-content-edit {
  display: block; width: 100%; box-sizing: border-box; min-height: 64px;
  text-align: left; border: 1px solid rgba(37, 99, 235, .45); background: var(--msn-bg); padding: 4px 6px; border-radius: 5px;
  color: inherit; font-size: 12.5px; line-height: 1.55; white-space: pre-wrap;
  word-break: break-word; font-family: inherit; resize: none; overflow: hidden; outline: none;
}
.msn-board-content-edit:focus { border-color: var(--msn-accent); box-shadow: 0 0 0 2px rgba(37, 99, 235, .15); }
.msn-board-edit-actions { display: flex; justify-content: flex-end; gap: 6px; }

@media (max-width: 1180px) {
  .msn-left { flex-basis: 560px; width: 560px; }
  .msn-search { flex-basis: 170px; }
}
@media (max-width: 900px) {
  /* The notes wall owns the full width; the collapse button still works on
     wider windows, so nothing becomes unreachable at 800px. */
  .msn-left { display: none; }
  .msn-brand-sub { display: none; }
  .msn-btn-label { display: none; }
  .msn-btn.primary.has-label { width: 30px; padding: 0; }
  .msn-search { flex-basis: 140px; min-width: 120px; }
  .msn-notes-head { padding: 8px 10px; }
  .msn-notes-main { padding: 10px; }
}
@media (max-width: 720px) {
  .msn-topbar { padding: 0 9px; gap: 7px; }
  .msn-brand-title { font-size: 12.5px; }
  .msn-status-pill .label { display: none; }
  .msn-filter button { padding: 0 6px; }
  .msn-mode-chip { display: none; }
}
@media (max-width: 560px) {
  .msn-topbar { flex-wrap: wrap; min-height: 0; padding: 6px 8px; row-gap: 4px; }
  .msn-notes-main { padding: 8px; }
  .msn-card { padding: 10px; }
  .msn-card-title { font-size: 13px; }
  .msn-dialog { width: calc(100vw - 20px); }
}

/* ---------- 点击反馈与过渡（系统开启「减少动态效果」时自动关闭） ---------- */
.msn-btn {
  transition: background .12s ease, border-color .12s ease, opacity .12s ease,
    transform .12s cubic-bezier(.2, .8, .2, 1), box-shadow .12s ease;
}
.msn-btn:hover:not(:disabled) { box-shadow: 0 1px 4px rgba(15, 23, 42, .10); }
.msn-btn:active:not(:disabled) {
  transform: scale(.955);
  box-shadow: inset 0 1px 3px rgba(15, 23, 42, .18);
}
.msn-btn.primary:active:not(:disabled) { box-shadow: inset 0 2px 5px rgba(0, 0, 0, .22); }
.msn-filter button,
.msn-undo button,
.msn-mode-chip,
.msn-log-item,
.msn-status-pill {
  transition: background .12s ease, transform .1s ease, box-shadow .12s ease;
}
.msn-filter button:active,
.msn-undo button:active,
.msn-mode-chip:active { transform: scale(.94); }
.msn-log-item:active { transform: scale(.995); }
/* 切换状态筛选时，选中项轻轻弹一下，给出「点了、生效了」的反馈。 */
.msn-filter button.active { animation: msn-pop .18s cubic-bezier(.2, .8, .2, 1); }
@keyframes msn-pop {
  0% { transform: scale(.92); }
  60% { transform: scale(1.04); }
  100% { transform: scale(1); }
}
.msn-toast { animation: msn-toast-in .18s ease-out; }
@keyframes msn-toast-in {
  from { opacity: 0; transform: translateY(8px) scale(.98); }
  to { opacity: 1; transform: none; }
}
.msn-card { transition: box-shadow .16s ease, transform .16s ease, background .16s ease; }
.msn-card:active { transform: scale(.995); }
@media (prefers-reduced-motion: reduce) {
  .msn-btn,
  .msn-filter button,
  .msn-undo button,
  .msn-mode-chip,
  .msn-log-item,
  .msn-status-pill,
  .msn-toast,
  .msn-card { transition: none !important; animation: none !important; }
  .msn-btn:active:not(:disabled),
  .msn-filter button:active,
  .msn-undo button:active,
  .msn-mode-chip:active,
  .msn-log-item:active,
  .msn-card:active { transform: none; }
}

/* ---------- 深色主题适配 ----------
   entry.tsx 在检测到深色主题时给 <html> 加 .msn-dark。
   这里把所有写死的浅色底/深色字统一换成深色可读的版本：
   文字统一走浅灰白、底色走半透明浅色（在深底上自然变浅），
   保证按钮、标签、卡片文字与底色始终有足够对比度。 */
.msn-dark .msn-root {
  --msn-dark-bg: rgba(255, 255, 255, .10);
  --msn-dark-bg-strong: rgba(255, 255, 255, .16);
  --msn-dark-solid: #1f2430;
  --msn-dark-ink: #e8ebf2;
  --msn-dark-ink-soft: #b9c0cf;
  --msn-dark-blue-bg: rgba(96, 140, 255, .22);
  --msn-dark-blue-border: rgba(120, 165, 255, .38);
  --msn-dark-blue-ink: #c9dcff;
  --msn-dark-green-bg: rgba(72, 187, 120, .22);
  --msn-dark-green-ink: #a8e6c2;
  --msn-dark-red-bg: rgba(240, 110, 110, .18);
  --msn-dark-red-ink: #ffb9b9;
  --msn-dark-amber-bg: rgba(230, 170, 70, .18);
  --msn-dark-amber-ink: #f2cf90;
  --msn-dark-pink-bg: rgba(240, 120, 175, .20);
  --msn-dark-pink-ink: #ffc4e0;
  --msn-dark-yellow-bg: rgba(235, 205, 90, .22);
  --msn-dark-yellow-ink: #f3e2a0;
  --msn-dark-line: rgba(255, 255, 255, .16);
  --msn-dark-shadow: 0 6px 18px rgba(0, 0, 0, .45);
}
/* 主题令牌未注入时的兜底：保证深色背景本身不刺眼。 */
.msn-dark .msn-root { background: var(--msn-bg, #151922); color: var(--msn-text, #e8ebf2); }

/* 通用按钮与文字 */
.msn-dark .msn-btn.primary { color: #fff; }
.msn-dark .msn-status-pill { color: var(--msn-dark-ink-soft); background: var(--msn-dark-bg); }
.msn-dark .msn-mode-chip.rule { color: var(--msn-dark-amber-ink); border-color: rgba(230, 170, 70, .38); background: var(--msn-dark-amber-bg); }
.msn-dark .msn-mode-chip.ai { color: var(--msn-dark-blue-ink); }

/* 邮件动态列表 */
.msn-dark .msn-log-tag.action { color: var(--msn-dark-green-ink); background: var(--msn-dark-green-bg); }
.msn-dark .msn-log-tag.skip { color: var(--msn-dark-ink-soft); }
.msn-dark .msn-log-full.action { color: var(--msn-dark-green-ink); background: var(--msn-dark-green-bg); }

/* 待确认进展 / 提示条 */
.msn-dark .msn-pending { border-color: rgba(230, 170, 70, .38); background: var(--msn-dark-amber-bg); }
.msn-dark .msn-banner.warn { color: var(--msn-dark-amber-ink); background: var(--msn-dark-amber-bg); }
.msn-dark .msn-banner.offline,
.msn-dark .msn-banner.error { color: var(--msn-dark-red-ink); background: var(--msn-dark-red-bg); }

/* 便签区顶部 */
.msn-dark .msn-notes-title { background: var(--msn-dark-bg); color: var(--msn-dark-ink); }
.msn-dark .msn-notes-title small { color: var(--msn-dark-ink-soft); }
.msn-dark .msn-filter { background: var(--msn-dark-bg); }
.msn-dark .msn-filter button { color: var(--msn-dark-ink-soft); }
.msn-dark .msn-filter button:hover { background: var(--msn-dark-bg-strong); }
.msn-dark .msn-filter button.active { background: var(--msn-dark-green-bg); color: var(--msn-dark-green-ink); }
.msn-dark .msn-search { background: var(--msn-dark-bg); }
.msn-dark .msn-notes-head-content > .msn-btn:not(.primary),
.msn-dark .msn-notes-head-content > .msn-btn:not(.primary):hover {
  background: var(--msn-dark-blue-bg); border-color: var(--msn-dark-blue-border); color: var(--msn-dark-blue-ink);
}

/* 便签卡片：边框 / 阴影 / 优先级色条 / 标签 */
.msn-dark .msn-card,
.msn-dark .msn-board-card { border-color: var(--msn-dark-line); box-shadow: 0 2px 6px rgba(0, 0, 0, .35); }
.msn-dark .msn-card:hover,
.msn-dark .msn-board-card:hover { box-shadow: var(--msn-dark-shadow); }
.msn-dark .msn-card.priority-high { border-top-color: var(--msn-dark-pink-bg); }
.msn-dark .msn-card.priority-medium { border-top-color: var(--msn-dark-yellow-bg); }
.msn-dark .msn-card.priority-low { border-top-color: var(--msn-dark-bg-strong); }
.msn-dark .msn-priority-tag.high { color: var(--msn-dark-pink-ink); background: var(--msn-dark-pink-bg); border-color: rgba(240, 120, 175, .35); }
.msn-dark .msn-priority-tag.medium { color: var(--msn-dark-yellow-ink); background: var(--msn-dark-yellow-bg); border-color: rgba(235, 205, 90, .35); }
.msn-dark .msn-priority-tag.low { color: var(--msn-dark-ink-soft); background: var(--msn-dark-bg); border-color: var(--msn-dark-line); }
.msn-dark .msn-overdue-tag { color: var(--msn-dark-red-ink); background: var(--msn-dark-red-bg); border-color: rgba(240, 110, 110, .38); }
.msn-dark .msn-card-status { border-color: var(--msn-dark-line); background: var(--msn-dark-bg); }
.msn-dark .msn-card-status.todo { color: var(--msn-dark-ink-soft); }
.msn-dark .msn-card-status.in_progress { color: var(--msn-dark-blue-ink); background: var(--msn-dark-blue-bg); }
.msn-dark .msn-card-status.done { color: var(--msn-dark-green-ink); background: var(--msn-dark-green-bg); }
.msn-dark .msn-card-mail-link { border-color: var(--msn-dark-blue-border); background: var(--msn-dark-blue-bg); color: var(--msn-dark-blue-ink); }
.msn-dark .msn-card-mail-link:hover { border-color: var(--msn-dark-blue-ink); }
.msn-dark .msn-card-meta { color: var(--msn-dark-ink-soft); }
.msn-dark .msn-meta-sender { color: var(--msn-dark-blue-ink); }
.msn-dark .msn-card-subject { background: var(--msn-dark-bg); color: var(--msn-dark-ink-soft); }
.msn-dark .msn-meta-subject,
.msn-dark .msn-meta-time { color: var(--msn-dark-ink-soft); }
.msn-dark .msn-deadline { color: var(--msn-dark-ink-soft); background: var(--msn-dark-bg); }
.msn-dark .msn-deadline.past { color: var(--msn-dark-red-ink); background: var(--msn-dark-red-bg); }
.msn-dark .msn-deadline.today,
.msn-dark .msn-deadline.soon { color: var(--msn-dark-amber-ink); background: var(--msn-dark-amber-bg); }
.msn-dark .msn-manual-chip { color: var(--msn-dark-blue-ink); background: var(--msn-dark-blue-bg); }
.msn-dark .msn-update-bar { border-color: rgba(230, 170, 70, .38); background: var(--msn-dark-amber-bg); color: var(--msn-dark-amber-ink); }
.msn-dark .msn-inline-progress { border-color: rgba(230, 170, 70, .38); background: var(--msn-dark-amber-bg); color: var(--msn-dark-amber-ink); }
.msn-dark .msn-card-title:focus { background: var(--msn-dark-bg); }

/* 弹窗 / 表单测试结果 */
.msn-dark .msn-test-result.ok { color: var(--msn-dark-green-ink); background: var(--msn-dark-green-bg); }
.msn-dark .msn-test-result.fail { color: var(--msn-dark-red-ink); background: var(--msn-dark-red-bg); }

/* 崩溃兜底页 */
.msn-dark .msn-crash { background: var(--msn-dark-solid); color: var(--msn-dark-ink); }
.msn-dark .msn-crash-text { color: var(--msn-dark-ink-soft); }

/* 折叠侧栏入口 */
.msn-dark .msn-left.closed .msn-left-head > .msn-btn {
  background: var(--msn-dark-blue-bg); border-color: var(--msn-dark-blue-border); color: var(--msn-dark-blue-ink);
  box-shadow: 0 0 0 3px rgba(96, 140, 255, .18), 0 1px 4px rgba(0, 0, 0, .35);
}
.msn-dark .msn-left.closed .msn-left-head > .msn-btn:hover { background: rgba(96, 140, 255, .32); }
.msn-dark .msn-left.closed .msn-left-head > .msn-btn svg,
.msn-dark .msn-rail-label { color: var(--msn-dark-blue-ink); }

/* 视图切换 / 备忘录 */
.msn-dark .msn-segmented button { color: var(--msn-dark-ink-soft); }
.msn-dark .msn-segmented button.active { background: var(--msn-dark-bg); color: var(--msn-dark-ink); }
.msn-dark .msn-segmented.tab button.active { background: var(--msn-dark-blue-bg); color: var(--msn-dark-blue-ink); }
.msn-dark .msn-segmented button.tone-success.active { color: var(--msn-dark-green-ink); }
.msn-dark .msn-segmented button.tone-danger.active { color: var(--msn-dark-red-ink); }
.msn-dark .msn-segmented button.tone-warn.active { color: var(--msn-dark-amber-ink); }
.msn-dark .msn-swatch,
.msn-dark .msn-board-filter { border-color: var(--msn-dark-line); }
.msn-dark .msn-board-filter.all { color: var(--msn-dark-ink-soft); }
.msn-dark .msn-board-filter.all.active { color: var(--msn-dark-ink); }
.msn-dark .msn-board-status { background: var(--msn-dark-bg); color: var(--msn-dark-ink); }
.msn-dark .msn-board-status[data-tone='brand'] { background: var(--msn-dark-blue-bg); }
.msn-dark .msn-board-status[data-tone='success'] { background: var(--msn-dark-green-bg); }
.msn-dark .msn-board-status[data-tone='danger'] { background: var(--msn-dark-red-bg); }
.msn-dark .msn-board-status[data-tone='warn'] { background: var(--msn-dark-amber-bg); }
.msn-dark .msn-board-dot { border-color: var(--msn-dark-line); }
.msn-dark .msn-board-picker { background: var(--msn-dark-bg); border-color: var(--msn-dark-line); }
.msn-dark .msn-board-content, .msn-dark .msn-board-content-edit { background: transparent; }

/* 设置里的状态标签 */
.msn-dark .msn-settings-status-item { border-color: var(--msn-dark-line); background: var(--msn-dark-bg); color: var(--msn-dark-ink-soft); }
.msn-dark .msn-settings-status-item[data-tone='brand'] { color: var(--msn-dark-blue-ink); border-color: var(--msn-dark-blue-border); }
.msn-dark .msn-settings-status-item[data-tone='success'] { color: var(--msn-dark-green-ink); }
.msn-dark .msn-settings-status-item[data-tone='danger'] { color: var(--msn-dark-red-ink); }
.msn-dark .msn-settings-status-item[data-tone='warn'] { color: var(--msn-dark-amber-ink); }

/* ── 邮件详情弹窗：正文默认折叠 / 富文本（图表）渲染 ───────────────────── */
/* 右上角「显示全文 / 收起」按钮：和关闭按钮同一行，紧挨在其左侧。 */
.msn-detail-toggle { flex: 0 0 auto; white-space: nowrap; margin-top: 2px; }
/* 折叠态预览：只显示一小段文本或提示，不撑高弹窗。 */
.msn-mail-preview {
  font-size: 12px; line-height: 1.7; color: var(--msn-muted);
  padding: 10px 12px; border-radius: 7px;
  background: var(--msn-panel); border: 1px dashed var(--msn-line-soft);
  max-height: 8.5em; overflow: hidden; white-space: pre-wrap; word-break: break-word;
}
.msn-mail-preview-text { color: var(--msn-text); }
/* 展开态：HTML 邮件用 sandbox iframe 原生渲染，白底保证深色主题下也能读清图表。 */
.msn-mail-frame {
  display: block; width: 100%; border: 1px solid var(--msn-line-soft);
  border-radius: 7px; background: #ffffff;
}
`;

// src/client/entry.tsx
var { useCallback, useEffect: useEffect2, useMemo: useMemo2, useRef: useRef3, useState: useState2 } = React3;
var NOTIFY_KEY = "msn:desktop-notify";
function errorText(error) {
  if (error instanceof Error) {
    if (error.name === "AbortError") return tr("\u8BF7\u6C42\u8D85\u65F6\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u662F\u5426\u6B63\u5E38");
    return error.message;
  }
  return String(error || tr("\u672A\u77E5\u9519\u8BEF"));
}
function boardExcerpt(content, max = 40) {
  const flat = content.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max)}\u2026` : flat;
}
function configToForm(config) {
  return {
    email: config.email,
    imapPassword: "",
    // 不回显已保存的密码，避免出现在 DOM / 截图里
    imapHost: config.imapHost,
    imapPort: String(config.imapPort),
    // 与宿主端一致：993 强制隐式 TLS、143 强制 STARTTLS，界面显示校正后的值。
    imapSecure: config.imapPort === 993 ? true : config.imapPort === 143 ? false : config.imapSecure,
    imapRejectUnauthorized: config.imapRejectUnauthorized,
    windowDays: String(config.windowDays),
    maxMails: String(config.maxMails),
    autoSync: config.autoSync,
    syncIntervalMin: String(config.syncIntervalMin),
    llmEnabled: config.llmEnabled,
    llmBaseUrl: config.llmBaseUrl,
    llmModel: config.llmModel,
    llmApiKey: "",
    // 不回显已保存的 Key
    autoOpen: window.localStorage.getItem("msn:auto-open") !== "0"
  };
}
function formToPatch(form) {
  const patch = {
    email: form.email.trim(),
    imapHost: form.imapHost.trim(),
    imapPort: Number(form.imapPort) || 993,
    imapSecure: form.imapSecure,
    imapRejectUnauthorized: form.imapRejectUnauthorized,
    windowDays: Number(form.windowDays) || 3,
    maxMails: Number(form.maxMails) || 50,
    autoSync: form.autoSync,
    syncIntervalMin: Number(form.syncIntervalMin) || 60,
    llmEnabled: form.llmEnabled,
    llmBaseUrl: form.llmBaseUrl.trim(),
    llmModel: form.llmModel.trim(),
    onboarded: true
  };
  if (form.imapPassword.trim()) patch.imapPassword = form.imapPassword.trim();
  if (form.llmApiKey.trim()) patch.llmApiKey = form.llmApiKey.trim();
  return patch;
}
function useOnline() {
  const [online, setOnline] = useState2(
    () => typeof navigator === "undefined" ? true : navigator.onLine
  );
  useEffect2(() => {
    const up = () => setOnline(true);
    const down = () => setOnline(false);
    window.addEventListener("online", up);
    window.addEventListener("offline", down);
    return () => {
      window.removeEventListener("online", up);
      window.removeEventListener("offline", down);
    };
  }, []);
  return online;
}
function useColumns(ref) {
  const [columns, setColumns] = useState2(3);
  useEffect2(() => {
    const element = ref.current;
    if (!element) return;
    const update = () => {
      const width = element.clientWidth;
      setColumns(width >= 1160 ? 4 : width >= 850 ? 3 : width >= 540 ? 2 : 1);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return columns;
}
function matchesFilter(note, filter) {
  return filter === "all" || (filter === "done" ? note.status === "done" : note.status === filter);
}
function matchesQuery(note, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [note.title, note.description, note.latestProgress, note.emailSubject, note.emailFromName, note.emailFrom].join(" ").toLowerCase().includes(q);
}
function overdueDays(value) {
  if (!value) return 0;
  const date = /* @__PURE__ */ new Date(`${value.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(date.getTime())) return 0;
  const now = /* @__PURE__ */ new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((today.getTime() - date.getTime()) / 864e5));
}
function postponeDate(value, days) {
  const now = /* @__PURE__ */ new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const parsed = value ? /* @__PURE__ */ new Date(`${value.slice(0, 10)}T00:00:00`) : today;
  const base = !Number.isNaN(parsed.getTime()) && parsed.getTime() > today.getTime() ? parsed : today;
  base.setDate(base.getDate() + days);
  const pad = (n) => String(n).padStart(2, "0");
  return `${base.getFullYear()}-${pad(base.getMonth() + 1)}-${pad(base.getDate())}`;
}
function Spinner() {
  return /* @__PURE__ */ React3.createElement("span", { className: "msn-spinner", "aria-hidden": true });
}
function StatusPill({
  sync,
  online,
  reachable
}) {
  if (!online || !reachable) {
    return /* @__PURE__ */ React3.createElement(
      "span",
      {
        className: "msn-status-pill off",
        title: !online ? tr("\u5F53\u524D\u5904\u4E8E\u79BB\u7EBF\u72B6\u6001\uFF0C\u672C\u5730\u6570\u636E\u4ECD\u53EF\u67E5\u770B\u548C\u7F16\u8F91\uFF1B\u7F51\u7EDC\u6062\u590D\u540E\u4F1A\u81EA\u52A8\u91CD\u8FDE") : tr("\u5F53\u524D\u5904\u4E8E\u79BB\u7EBF\u72B6\u6001\uFF08\u672C\u5730\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u8FBE\uFF09\uFF0C\u5386\u53F2\u4FBF\u7B7E\u4ECD\u53EF\u67E5\u770B\u548C\u7F16\u8F91\uFF1B\u6062\u590D\u540E\u4F1A\u81EA\u52A8\u91CD\u8FDE")
      },
      /* @__PURE__ */ React3.createElement("span", { className: "dot" }),
      /* @__PURE__ */ React3.createElement("span", { className: "label" }, tr("\u79BB\u7EBF"))
    );
  }
  if (!sync.sourceOk) {
    return /* @__PURE__ */ React3.createElement("span", { className: "msn-status-pill warn", title: trServer(sync.lastError) || tr("\u5C1A\u672A\u914D\u7F6E\u90AE\u7BB1") }, /* @__PURE__ */ React3.createElement("span", { className: "dot" }), /* @__PURE__ */ React3.createElement("span", { className: "label" }, tr("\u672A\u914D\u7F6E\u90AE\u7BB1")));
  }
  if (sync.syncing) {
    return /* @__PURE__ */ React3.createElement("span", { className: "msn-status-pill" }, /* @__PURE__ */ React3.createElement(Spinner, null), /* @__PURE__ */ React3.createElement("span", { className: "label" }, tr("\u62C9\u53D6\u4E2D")));
  }
  return /* @__PURE__ */ React3.createElement("span", { className: "msn-status-pill ok", title: sync.lastSyncAt ? tf("\u4E0A\u6B21\u540C\u6B65 {time}", { time: formatDateTime(sync.lastSyncAt) }) : tr("\u5C1A\u672A\u540C\u6B65") }, /* @__PURE__ */ React3.createElement("span", { className: "dot" }), /* @__PURE__ */ React3.createElement("span", { className: "label" }, sync.lastSyncAt ? tf("\u5DF2\u540C\u6B65 {time}", { time: formatTime(sync.lastSyncAt) }) : tr("\u5C31\u7EEA")));
}
function EmptyState({
  configured,
  onSetup,
  onDemo,
  onSync,
  syncing
}) {
  return /* @__PURE__ */ React3.createElement("div", { className: "msn-empty" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-empty-mark" }, /* @__PURE__ */ React3.createElement(NoteIcon, { size: 24 })), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-title" }, configured ? tr("\u8FD8\u6CA1\u6709\u5907\u5FD8\u5F55") : tr("\u8FDE\u63A5\u4F60\u7684\u90AE\u7BB1")), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-text" }, configured ? tr("\u70B9\u51FB\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\uFF0C\u4ECE\u6700\u8FD1\u51E0\u5929\u7684\u90AE\u4EF6\u91CC\u627E\u51FA\u9700\u8981\u4F60\u5904\u7406\u7684\u4E8B\uFF0C\u751F\u6210\u4FBF\u7B7E\u3002\u91CD\u590D\u62C9\u53D6\u4E0D\u4F1A\u4EA7\u751F\u91CD\u590D\u4FBF\u7B7E\u3002") : tr("\u8BBE\u7F6E\u90AE\u7BB1\u5730\u5740\u548C IMAP \u5E94\u7528\u4E13\u7528\u5BC6\u7801\u540E\uFF0C\u70B9\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\u5373\u53EF\u628A\u9700\u8981\u4F60\u5904\u7406\u7684\u90AE\u4EF6\u53D8\u6210\u4FBF\u7B7E\u3002\u6240\u6709\u5185\u5BB9\u53EA\u4FDD\u5B58\u5728\u672C\u673A\u3002")), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-actions" }, configured ? /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn primary", onClick: onSync, disabled: syncing }, syncing ? /* @__PURE__ */ React3.createElement(Spinner, null) : /* @__PURE__ */ React3.createElement(SyncIcon, { size: 14 }), syncing ? tr("\u6B63\u5728\u62C9\u53D6\u2026") : tr("\u62C9\u53D6\u90AE\u4EF6")) : /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn primary", onClick: onSetup }, /* @__PURE__ */ React3.createElement(SettingsIcon, { size: 14 }), tr("\u914D\u7F6E\u90AE\u7BB1")), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn", onClick: onDemo }, /* @__PURE__ */ React3.createElement(SparkIcon, { size: 14 }), tr("\u7528\u793A\u4F8B\u6570\u636E\u6F14\u793A"))));
}
function resolveBoardColors(colors) {
  if (!Array.isArray(colors)) return { colors: DEFAULT_BOARD_COLORS, locked: false };
  if (colors.length === 0) return { colors: DEFAULT_BOARD_COLORS.slice(0, 1), locked: true };
  return { colors, locked: false };
}
function resolveBoardStatuses(statuses) {
  return statuses?.length ? statuses : DEFAULT_BOARD_STATUSES;
}
function BoardNoteDialog({
  initial,
  colors,
  colorsLocked,
  statuses,
  onSave,
  onClose,
  onToast
}) {
  const dialogRef = useDialogBehavior(onClose);
  const [content, setContent] = useState2(initial?.content || "");
  const [color, setColor] = useState2(initial?.color || colors[0]?.key || "yellow");
  const [status, setStatus2] = useState2(initial?.status || statuses[0]?.key || "todo");
  const [saving, setSaving] = useState2(false);
  const save = async () => {
    const value = content.trim();
    if (!value) {
      onToast(tr("\u5907\u5FD8\u5F55\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A"), "error");
      return;
    }
    if (saving) return;
    setSaving(true);
    try {
      await onSave({ content: value, color, status });
      onClose();
    } catch (error) {
      onToast(errorText(error), "error");
    } finally {
      setSaving(false);
    }
  };
  return /* @__PURE__ */ React3.createElement(
    "div",
    {
      className: "msn-overlay",
      onMouseDown: (event) => {
        if (event.target === event.currentTarget) onClose();
      }
    },
    /* @__PURE__ */ React3.createElement(
      "div",
      {
        ref: dialogRef,
        tabIndex: -1,
        className: "msn-dialog",
        style: { width: "min(520px, 100%)" },
        role: "dialog",
        "aria-modal": "true",
        "aria-label": initial ? tr("\u7F16\u8F91\u5907\u5FD8\u5F55") : tr("\u65B0\u5EFA\u5907\u5FD8\u5F55")
      },
      /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-head" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-brand-mark", style: { width: 34, height: 34 } }, /* @__PURE__ */ React3.createElement(NoteIcon, { size: 18 })), /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-head-text" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-title" }, initial ? tr("\u7F16\u8F91\u5907\u5FD8\u5F55") : tr("\u65B0\u5EFA\u5907\u5FD8\u5F55")), /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-sub" }, tr("\u5907\u5FD8\u5F55\u4E0E\u90AE\u4EF6\u5F85\u529E\u5206\u5F00\u4FDD\u5B58\uFF0C\u4E92\u4E0D\u5F71\u54CD"))), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn ghost small icon", onClick: onClose, "aria-label": tr("\u5173\u95ED") }, /* @__PURE__ */ React3.createElement(CloseIcon, { size: 14 }))),
      /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-body" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-field", style: { marginBottom: 12 } }, /* @__PURE__ */ React3.createElement("span", { className: "msn-label" }, tr("\u5185\u5BB9")), /* @__PURE__ */ React3.createElement(
        "textarea",
        {
          className: "msn-textarea",
          value: content,
          maxLength: 4e3,
          autoFocus: true,
          onChange: (event) => setContent(event.target.value),
          placeholder: tr("\u968F\u624B\u8BB0\u70B9\u4EC0\u4E48\u2026"),
          "aria-label": tr("\u5907\u5FD8\u5F55\u5185\u5BB9"),
          style: { minHeight: 130 }
        }
      )), colorsLocked ? null : /* @__PURE__ */ React3.createElement("div", { className: "msn-field", style: { marginBottom: 12 } }, /* @__PURE__ */ React3.createElement("span", { className: "msn-label" }, tr("\u989C\u8272")), /* @__PURE__ */ React3.createElement("div", { className: "msn-swatches", role: "radiogroup", "aria-label": tr("\u5907\u5FD8\u5F55\u989C\u8272") }, colors.map((option) => /* @__PURE__ */ React3.createElement(
        "button",
        {
          key: option.key,
          type: "button",
          role: "radio",
          "aria-checked": color === option.key,
          "aria-label": option.label,
          title: option.label,
          className: `msn-swatch ${color === option.key ? "active" : ""}`,
          style: { background: option.background },
          onClick: () => setColor(option.key)
        }
      )))), /* @__PURE__ */ React3.createElement("div", { className: "msn-field" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-label" }, tr("\u72B6\u6001")), /* @__PURE__ */ React3.createElement("div", { className: "msn-segmented", role: "radiogroup", "aria-label": tr("\u5907\u5FD8\u5F55\u72B6\u6001") }, statuses.map((option) => /* @__PURE__ */ React3.createElement(
        "button",
        {
          key: option.key,
          type: "button",
          role: "radio",
          "aria-checked": status === option.key,
          className: `${status === option.key ? "active" : ""} tone-${option.tone}`,
          onClick: () => setStatus2(option.key)
        },
        option.label
      ))))),
      /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-foot" }, /* @__PURE__ */ React3.createElement("span", { className: "grow", style: { color: "var(--msn-faint)", fontSize: 10 } }, tr("\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u5728\u5173\u95ED\u540E\u4E0D\u4F1A\u4FDD\u7559")), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", onClick: onClose }, tr("\u53D6\u6D88")), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small primary", disabled: saving, onClick: () => void save() }, saving ? tr("\u4FDD\u5B58\u4E2D\u2026") : tr("\u4FDD\u5B58")))
    )
  );
}
function BoardNoteCard({
  note,
  colors,
  colorsLocked,
  statuses,
  busy,
  onUpdateColor,
  onUpdateStatus,
  onSaveContent,
  onDelete
}) {
  const [picker, setPicker] = useState2(null);
  const [editing, setEditing] = useState2(false);
  const [draft, setDraft] = useState2(note.content);
  const [savingLocal, setSavingLocal] = useState2(false);
  const textareaRef = React3.useRef(null);
  const savingRef = React3.useRef(false);
  const palette = colors.find((item) => item.key === note.color) ?? colors[0];
  const statusOption = statuses.find((item) => item.key === note.status) ?? statuses[0];
  useEffect2(() => {
    if (!editing) setDraft(note.content);
  }, [note.content, editing]);
  useEffect2(() => {
    if (!editing) return;
    const el = textareaRef.current;
    if (!el) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [editing]);
  useEffect2(() => {
    if (!editing) return;
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [editing, draft]);
  const cancelEdit = () => {
    setDraft(note.content);
    setEditing(false);
  };
  const commitEdit = async () => {
    if (savingRef.current) return;
    if (draft.trim() === note.content.trim()) {
      setDraft(note.content);
      setEditing(false);
      return;
    }
    savingRef.current = true;
    setSavingLocal(true);
    try {
      const ok = await onSaveContent(note.id, draft);
      if (ok) setEditing(false);
    } finally {
      savingRef.current = false;
      setSavingLocal(false);
    }
  };
  return /* @__PURE__ */ React3.createElement(
    "article",
    {
      className: "msn-board-card",
      style: { background: palette?.background, color: palette?.text },
      "aria-label": note.content.slice(0, 40),
      onMouseLeave: () => setPicker(null)
    },
    /* @__PURE__ */ React3.createElement("div", { className: "msn-board-card-top" }, /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-board-status",
        "data-tone": statusOption?.tone || "neutral",
        disabled: busy,
        title: tr("\u66F4\u65B0\u72B6\u6001"),
        "aria-label": tf("\u72B6\u6001\uFF1A{label}\uFF0C\u70B9\u51FB\u66F4\u65B0", { label: statusOption?.label || note.status }),
        onClick: () => setPicker(picker === "status" ? null : "status")
      },
      statusOption?.label || note.status
    ), /* @__PURE__ */ React3.createElement("div", { className: "msn-board-tools" }, colorsLocked ? null : /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-board-tool",
        title: tr("\u66F4\u6362\u989C\u8272"),
        "aria-label": tr("\u66F4\u6362\u989C\u8272"),
        disabled: busy,
        onClick: () => setPicker(picker === "color" ? null : "color")
      },
      /* @__PURE__ */ React3.createElement("span", { className: "msn-board-dot", style: { background: palette?.background } })
    ), /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-board-tool",
        title: tr("\u5220\u9664"),
        "aria-label": tr("\u5220\u9664\u5907\u5FD8\u5F55"),
        disabled: busy,
        onClick: () => onDelete(note)
      },
      /* @__PURE__ */ React3.createElement(TrashIcon, { size: 12 })
    ))),
    picker === "color" ? /* @__PURE__ */ React3.createElement("div", { className: "msn-board-picker", role: "listbox", "aria-label": tr("\u9009\u62E9\u989C\u8272") }, colors.map((option) => /* @__PURE__ */ React3.createElement(
      "button",
      {
        key: option.key,
        type: "button",
        role: "option",
        "aria-selected": option.key === note.color,
        className: `msn-swatch small ${option.key === note.color ? "active" : ""}`,
        style: { background: option.background },
        title: option.label,
        "aria-label": option.label,
        onClick: () => {
          setPicker(null);
          if (option.key !== note.color) onUpdateColor(note.id, option.key);
        }
      }
    ))) : null,
    picker === "status" ? /* @__PURE__ */ React3.createElement("div", { className: "msn-board-picker column", role: "listbox", "aria-label": tr("\u9009\u62E9\u72B6\u6001") }, statuses.map((option) => /* @__PURE__ */ React3.createElement(
      "button",
      {
        key: option.key,
        type: "button",
        role: "option",
        "aria-selected": option.key === note.status,
        className: `msn-board-pick-item ${option.key === note.status ? "active" : ""}`,
        onClick: () => {
          setPicker(null);
          if (option.key !== note.status) onUpdateStatus(note.id, option.key);
        }
      },
      option.label
    ))) : null,
    editing ? /* @__PURE__ */ React3.createElement("div", { className: "msn-board-editor" }, /* @__PURE__ */ React3.createElement(
      "textarea",
      {
        ref: textareaRef,
        className: "msn-board-content-edit",
        value: draft,
        rows: 2,
        disabled: savingLocal,
        "aria-label": tr("\u7F16\u8F91\u5907\u5FD8\u5F55"),
        onChange: (e) => setDraft(e.target.value),
        onBlur: () => void commitEdit(),
        onKeyDown: (e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            cancelEdit();
          } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            void commitEdit();
          }
        }
      }
    ), /* @__PURE__ */ React3.createElement("div", { className: "msn-board-edit-actions" }, /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-btn small",
        disabled: savingLocal,
        onMouseDown: (e) => e.preventDefault(),
        onClick: cancelEdit
      },
      tr("\u53D6\u6D88")
    ), /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-btn small primary",
        disabled: savingLocal,
        onMouseDown: (e) => e.preventDefault(),
        onClick: () => void commitEdit()
      },
      savingLocal ? tr("\u4FDD\u5B58\u4E2D\u2026") : tr("\u4FDD\u5B58")
    ))) : /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-board-content",
        title: tr("\u70B9\u51FB\u7F16\u8F91"),
        onClick: () => {
          setDraft(note.content);
          setEditing(true);
        }
      },
      note.content
    )
  );
}
function BoardNotesView({
  notes,
  colors,
  colorsLocked,
  statuses,
  busy,
  columns,
  onAdd,
  onUpdateColor,
  onUpdateStatus,
  onSaveContent,
  onDelete
}) {
  const [colorFilter, setColorFilter] = useState2("");
  const [query, setQuery] = useState2("");
  const [view, setView] = useState2("active");
  const activeTotal = notes.filter((note) => note.status !== "done").length;
  const doneTotal = notes.filter((note) => note.status === "done").length;
  const visible = notes.filter((note) => {
    if (colorFilter && note.color !== colorFilter) return false;
    if (!query.trim()) return true;
    return note.content.toLowerCase().includes(query.trim().toLowerCase());
  });
  const shown = visible.filter((note) => view === "done" ? note.status === "done" : note.status !== "done");
  const viewTotal = view === "done" ? doneTotal : activeTotal;
  return /* @__PURE__ */ React3.createElement("div", { className: "msn-board" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-board-bar" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-board-views", role: "tablist", "aria-label": tr("\u5907\u5FD8\u5F55\u89C6\u56FE") }, /* @__PURE__ */ React3.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": view === "active",
      className: `msn-board-view ${view === "active" ? "active" : ""}`,
      onClick: () => setView("active")
    },
    tf("\u5F85\u529E / \u8FDB\u884C\u4E2D\uFF08{n}\uFF09", { n: activeTotal })
  ), /* @__PURE__ */ React3.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": view === "done",
      className: `msn-board-view ${view === "done" ? "active" : ""}`,
      onClick: () => setView("done")
    },
    tf("\u5DF2\u5B8C\u6210 \xB7 \u5F52\u6863\uFF08{n}\uFF09", { n: doneTotal })
  )), /* @__PURE__ */ React3.createElement("div", { className: "msn-board-filters", role: "group", "aria-label": tr("\u6309\u989C\u8272\u7B5B\u9009") }, colorsLocked ? (
    // 色板被配置清空：颜色锁定，只显示说明，不提供色点筛选。
    /* @__PURE__ */ React3.createElement("span", { className: "msn-board-locked", title: tr("\u8BBE\u7F6E\u91CC\u628A\u8272\u677F\u6E05\u7A7A\u4E86\uFF0C\u989C\u8272\u5DF2\u9501\u5B9A") }, tr("\u989C\u8272\u5DF2\u9501\u5B9A"))
  ) : /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement(
    "button",
    {
      type: "button",
      className: `msn-board-filter all ${colorFilter === "" ? "active" : ""}`,
      onClick: () => setColorFilter(""),
      title: tr("\u5168\u90E8\u989C\u8272")
    },
    tr("\u5168\u90E8")
  ), colors.map((option) => /* @__PURE__ */ React3.createElement(
    "button",
    {
      key: option.key,
      type: "button",
      className: `msn-board-filter ${colorFilter === option.key ? "active" : ""}`,
      style: { background: option.background },
      title: option.label,
      "aria-label": tf("\u53EA\u770B{color}\u8272", { color: option.label }),
      "aria-pressed": colorFilter === option.key,
      onClick: () => setColorFilter((current2) => current2 === option.key ? "" : option.key)
    }
  )))), /* @__PURE__ */ React3.createElement("div", { className: "msn-search", style: { maxWidth: 210 } }, /* @__PURE__ */ React3.createElement(SearchIcon, { size: 13 }), /* @__PURE__ */ React3.createElement(
    "input",
    {
      value: query,
      onChange: (event) => setQuery(event.target.value),
      placeholder: tr("\u641C\u7D22\u5907\u5FD8\u5F55"),
      "aria-label": tr("\u641C\u7D22\u5907\u5FD8\u5F55")
    }
  )), /* @__PURE__ */ React3.createElement("span", { className: "grow" }), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn primary small", disabled: busy, onClick: onAdd }, /* @__PURE__ */ React3.createElement(PlusIcon, { size: 13 }), tr("\u65B0\u5EFA\u5907\u5FD8\u5F55"))), shown.length === 0 ? /* @__PURE__ */ React3.createElement("div", { className: "msn-empty", style: { minHeight: 220 } }, /* @__PURE__ */ React3.createElement(NoteIcon, { size: 26 }), notes.length === 0 ? /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-title" }, tr("\u8FD8\u6CA1\u6709\u5907\u5FD8\u5F55")), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-text" }, tr("\u5907\u5FD8\u5F55\u53EF\u4EE5\u968F\u624B\u8BB0\u5F55\u3001\u9009\u4E2A\u989C\u8272\u3001\u6807\u4E2A\u72B6\u6001\uFF0C\u548C\u90AE\u4EF6\u5F85\u529E\u5206\u5F00\u4FDD\u5B58\u3002")), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-actions" }, /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small primary", disabled: busy, onClick: onAdd }, /* @__PURE__ */ React3.createElement(PlusIcon, { size: 13 }), tr("\u65B0\u5EFA\u5907\u5FD8\u5F55")))) : viewTotal > 0 ? /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-title" }, tr("\u6CA1\u6709\u5339\u914D\u7684\u5907\u5FD8\u5F55")), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-text" }, tr("\u6362\u4E2A\u989C\u8272\u7B5B\u9009\uFF0C\u6216\u6E05\u7A7A\u641C\u7D22\u5173\u952E\u8BCD\u8BD5\u8BD5\u3002")), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-actions" }, /* @__PURE__ */ React3.createElement(
    "button",
    {
      type: "button",
      className: "msn-btn small",
      onClick: () => {
        setColorFilter("");
        setQuery("");
      }
    },
    tr("\u6E05\u9664\u7B5B\u9009")
  ))) : view === "active" ? /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-title" }, tr("\u6CA1\u6709\u5F85\u529E\u6216\u8FDB\u884C\u4E2D\u7684\u5907\u5FD8\u5F55")), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-text" }, tr("\u5DF2\u5B8C\u6210\u7684\u5907\u5FD8\u5F55\u90FD\u5728\u300C\u5DF2\u5B8C\u6210 \xB7 \u5F52\u6863\u300D\u91CC\u3002")), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-actions" }, /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", onClick: () => setView("done") }, tf("\u67E5\u770B\u5F52\u6863\uFF08{n}\uFF09", { n: doneTotal })))) : /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-title" }, tr("\u5F52\u6863\u91CC\u8FD8\u6CA1\u6709\u5DF2\u5B8C\u6210\u7684\u5907\u5FD8\u5F55")), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-text" }, tr("\u628A\u5907\u5FD8\u5F55\u72B6\u6001\u8BBE\u4E3A\u300C\u5DF2\u5B8C\u6210\u300D\u540E\u4F1A\u81EA\u52A8\u6536\u8FDB\u8FD9\u91CC\u3002")), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-actions" }, /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", onClick: () => setView("active") }, tf("\u67E5\u770B\u5F85\u529E / \u8FDB\u884C\u4E2D\uFF08{n}\uFF09", { n: activeTotal }))))) : /* @__PURE__ */ React3.createElement("div", { className: "msn-board-masonry", style: { columnCount: Math.max(1, columns) } }, shown.map((note) => /* @__PURE__ */ React3.createElement(
    BoardNoteCard,
    {
      key: note.id,
      note,
      colors,
      colorsLocked,
      statuses,
      busy,
      onUpdateColor,
      onUpdateStatus,
      onSaveContent,
      onDelete
    }
  ))));
}
function NoteCard(props) {
  const { note, highlighted, focused, busy, batchMode, selected, onToggleSelect, onBusy, onPatch, onStatus } = props;
  const [title, setTitle] = useState2(note.title);
  const [description, setDescription] = useState2(note.description);
  const [saving, setSaving] = useState2(false);
  const titleRef = useRef3(null);
  useEffect2(() => setTitle(note.title), [note.title]);
  useEffect2(() => setDescription(note.description), [note.description]);
  useEffect2(() => {
    const el = titleRef.current;
    if (!el) return;
    const computed = window.getComputedStyle(el);
    const lineHeight = parseFloat(computed.lineHeight) || 18.85;
    const padding = (parseFloat(computed.paddingTop) || 0) + (parseFloat(computed.paddingBottom) || 0);
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, lineHeight * 2 + padding + 1)}px`;
  }, [title]);
  const manual = (field) => note.manualFields.includes(field) ? "manual" : "";
  const isDone = note.status === "done";
  const nextStatus = note.status === "todo" ? "in_progress" : note.status === "in_progress" ? "done" : "todo";
  const actionLabel = note.status === "todo" ? tr("\u5F00\u59CB") : note.status === "in_progress" ? tr("\u5B8C\u6210") : tr("\u91CD\u65B0\u6253\u5F00");
  const save = async (patch, key) => {
    if (busy || saving) return;
    setSaving(true);
    onBusy(key);
    try {
      await onPatch(note.id, patch, note.rev);
    } catch (error) {
      setTitle(note.title);
      setDescription(note.description);
      props.onToast(errorText(error), "error");
    } finally {
      setSaving(false);
      onBusy(null);
    }
  };
  const commitTitle = () => {
    const value = title.trim();
    if (!value) {
      setTitle(note.title);
      props.onToast(tr("\u6807\u9898\u4E0D\u80FD\u4E3A\u7A7A"), "error");
      return;
    }
    if (value !== note.title) void save({ title: value }, `title:${note.id}`);
  };
  const commitDescription = () => {
    if (description.trim() !== note.description) {
      void save({ description: description.trim() }, `desc:${note.id}`);
    }
  };
  return /* @__PURE__ */ React3.createElement(
    "article",
    {
      tabIndex: 0,
      "aria-label": tf("{title}\uFF0C{status}", { title: note.title, status: note.status === "done" ? tr("\u5DF2\u5B8C\u6210") : note.status === "in_progress" ? tr("\u8FDB\u884C\u4E2D") : tr("\u5F85\u529E") }),
      className: [
        "msn-card",
        `priority-${note.priority}`,
        highlighted ? "flash" : "",
        focused ? "focused" : "",
        isDone ? "done" : "",
        batchMode ? "batch" : "",
        selected ? "selected" : ""
      ].filter(Boolean).join(" "),
      "data-note-id": note.id
    },
    /* @__PURE__ */ React3.createElement("div", { className: "msn-card-main" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-card-top" }, batchMode ? /* @__PURE__ */ React3.createElement(
      "input",
      {
        type: "checkbox",
        className: "msn-card-check",
        checked: Boolean(selected),
        "aria-label": tf("\u9009\u62E9\u4FBF\u7B7E\uFF1A{title}", { title: note.title }),
        onClick: (event) => event.stopPropagation(),
        onChange: () => onToggleSelect?.(note.id)
      }
    ) : null, /* @__PURE__ */ React3.createElement(
      "textarea",
      {
        ref: titleRef,
        className: "msn-card-title",
        rows: 1,
        maxLength: 200,
        value: title,
        placeholder: tr("\u6211\u8981\u505A\u7684\u4E8B"),
        "aria-label": tr("\u6211\u8981\u505A\u7684\u4E8B\uFF08\u4EFB\u52A1\u6807\u9898\uFF09"),
        title: tr("\u70B9\u51FB\u7F16\u8F91\uFF1A\u8FD9\u91CC\u5199\u300C\u6211\u8981\u505A\u7684\u4E8B\u300D\uFF0C\u6700\u591A\u663E\u793A\u4E24\u884C"),
        onChange: (event) => setTitle(event.target.value),
        onBlur: commitTitle,
        onKeyDown: (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            titleRef.current?.blur();
          }
          if (event.key === "Escape") {
            setTitle(note.title);
            titleRef.current?.blur();
          }
        },
        onClick: (event) => event.stopPropagation()
      }
    ), /* @__PURE__ */ React3.createElement(
      "select",
      {
        className: `msn-card-status ${note.status}`,
        value: note.status,
        "aria-label": tr("\u4FBF\u7B7E\u72B6\u6001"),
        title: note.manualFields.includes("status") ? tr("\u5DF2\u624B\u52A8\u7F16\u8F91\uFF0C\u90AE\u4EF6\u5237\u65B0\u4E0D\u4F1A\u8986\u76D6") : tr("\u4FEE\u6539\u72B6\u6001"),
        onClick: (event) => event.stopPropagation(),
        onChange: (event) => void onStatus(note.id, event.target.value, note.rev)
      },
      /* @__PURE__ */ React3.createElement("option", { value: "todo" }, tr("\u5F85\u529E")),
      /* @__PURE__ */ React3.createElement("option", { value: "in_progress" }, tr("\u8FDB\u884C\u4E2D")),
      /* @__PURE__ */ React3.createElement("option", { value: "done" }, tr("\u5DF2\u5B8C\u6210"))
    )), note.emailSubject ? /* @__PURE__ */ React3.createElement("div", { className: "msn-card-subject", title: tf("\u90AE\u4EF6\u4E3B\u9898\uFF1A{subject}", { subject: note.emailSubject }) }, /* @__PURE__ */ React3.createElement(MailIcon, { size: 11 }), /* @__PURE__ */ React3.createElement("span", { className: "msn-card-subject-text" }, note.emailSubject)) : null, /* @__PURE__ */ React3.createElement("div", { className: "msn-card-flags" }, /* @__PURE__ */ React3.createElement("span", { className: `msn-priority-tag ${note.priority}`, title: tf("\u4F18\u5148\u7EA7\uFF1A{level}", { level: priorityLabel(note.priority) }) }, priorityLabel(note.priority)), !isDone && overdueDays(note.deadline) > 0 ? /* @__PURE__ */ React3.createElement("span", { className: "msn-overdue-tag", title: tf("\u622A\u6B62\u65F6\u95F4 {date}\uFF0C\u5DF2\u8FC7\u671F", { date: formatDate(note.deadline) }) }, tf("\u5DF2\u903E\u671F {days} \u5929", { days: overdueDays(note.deadline) })) : null), /* @__PURE__ */ React3.createElement("div", { className: "msn-card-meta" }, note.emailFromName || note.emailFrom ? /* @__PURE__ */ React3.createElement(
      "span",
      {
        className: "msn-meta-item",
        title: note.emailFromName && note.emailFrom ? `${note.emailFromName} <${note.emailFrom}>` : note.emailFromName || note.emailFrom
      },
      /* @__PURE__ */ React3.createElement("span", { className: "msn-sender-dot" }, (note.emailFromName || note.emailFrom || "?").trim().charAt(0).toUpperCase()),
      /* @__PURE__ */ React3.createElement("span", { className: "msn-meta-sender" }, note.emailFromName || note.emailFrom)
    ) : null, /* @__PURE__ */ React3.createElement("span", { className: "msn-meta-item msn-meta-time" }, formatDateTime(note.emailDate || note.createdAt))), /* @__PURE__ */ React3.createElement("div", { className: "msn-card-link-row" }, /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-card-mail-link",
        title: tr("\u5728 DSH \u5185\u67E5\u770B\u90AE\u4EF6\u5168\u6587"),
        onClick: (event) => {
          event.stopPropagation();
          props.onOpenMail(note);
        }
      },
      /* @__PURE__ */ React3.createElement(MailIcon, { size: 12 }),
      tr("\u67E5\u770B\u90AE\u4EF6\u5168\u6587")
    )), note.hasUpdate ? /* @__PURE__ */ React3.createElement("div", { className: "msn-update-bar", title: tr("\u6709\u65B0\u7684\u90AE\u4EF6\u8FDB\u5C55") }, /* @__PURE__ */ React3.createElement(AlertIcon, { size: 14 }), /* @__PURE__ */ React3.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React3.createElement("div", null, tr("\u6709\u65B0\u8FDB\u5C55\u3002\u90AE\u4EF6\u5185\u5BB9\u4E0D\u4F1A\u8986\u76D6\u4F60\u624B\u52A8\u7F16\u8F91\u8FC7\u7684\u5B57\u6BB5\u3002")), /* @__PURE__ */ React3.createElement("div", { className: "msn-update-actions" }, /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", disabled: busy !== null, onClick: () => void props.onAdopt(note.id) }, tr("\u91C7\u7EB3\u5230\u63CF\u8FF0")), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small ghost", disabled: busy !== null, onClick: () => void props.onDismiss(note.id) }, tr("\u5FFD\u7565\u6B64\u8FDB\u5C55"))))) : null),
    /* @__PURE__ */ React3.createElement("div", { className: "msn-editor" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-editor-grid" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-field" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-label" }, tr("\u622A\u6B62\u65F6\u95F4"), note.manualFields.includes("deadline") ? /* @__PURE__ */ React3.createElement("span", { className: "manual-mark", title: tr("\u8FD9\u4E2A\u5B57\u6BB5\u4F60\u624B\u52A8\u6539\u8FC7\uFF0C\u90AE\u4EF6\u5237\u65B0\u4E0D\u4F1A\u8986\u76D6") }, "\u25CF") : null), /* @__PURE__ */ React3.createElement(
      "input",
      {
        type: "date",
        className: `msn-input ${manual("deadline")}`,
        value: note.deadline ? note.deadline.slice(0, 10) : "",
        onChange: (event) => void save({ deadline: event.target.value }, `deadline:${note.id}`)
      }
    ), /* @__PURE__ */ React3.createElement("div", { className: "msn-postpone-row" }, /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", disabled: busy !== null || saving, onClick: () => void save({ deadline: postponeDate(note.deadline, 1) }, `deadline:${note.id}`) }, tr("\u5EF6\u671F\u4E00\u5929")), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", disabled: busy !== null || saving, onClick: () => void save({ deadline: postponeDate(note.deadline, 7) }, `deadline:${note.id}`) }, tr("\u5EF6\u671F\u4E00\u5468")))), /* @__PURE__ */ React3.createElement("div", { className: "msn-field" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-label" }, tr("\u4F18\u5148\u7EA7"), note.manualFields.includes("priority") ? /* @__PURE__ */ React3.createElement("span", { className: "manual-mark", title: tr("\u8FD9\u4E2A\u5B57\u6BB5\u4F60\u624B\u52A8\u6539\u8FC7\uFF0C\u90AE\u4EF6\u5237\u65B0\u4E0D\u4F1A\u8986\u76D6") }, "\u25CF") : null), /* @__PURE__ */ React3.createElement(
      "select",
      {
        className: `msn-select ${manual("priority")}`,
        value: note.priority,
        onChange: (event) => void save({ priority: event.target.value }, `priority:${note.id}`)
      },
      /* @__PURE__ */ React3.createElement("option", { value: "high" }, tr("\u9AD8")),
      /* @__PURE__ */ React3.createElement("option", { value: "medium" }, tr("\u4E2D")),
      /* @__PURE__ */ React3.createElement("option", { value: "low" }, tr("\u4F4E"))
    )), /* @__PURE__ */ React3.createElement("div", { className: "msn-field full" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-label", title: tr("\u5BF9\u90AE\u4EF6\u5185\u5BB9\u7684\u6982\u62EC\u603B\u7ED3\uFF1B\u5B8C\u6574\u90AE\u4EF6\u70B9\u4E0A\u9762\u7684\u300C\u67E5\u770B\u90AE\u4EF6\u5168\u6587\u300D") }, tr("\u90AE\u4EF6\u5185\u5BB9\u603B\u7ED3"), note.manualFields.includes("description") ? /* @__PURE__ */ React3.createElement("span", { className: "manual-mark", title: tr("\u8FD9\u4E2A\u5B57\u6BB5\u4F60\u624B\u52A8\u6539\u8FC7\uFF0C\u90AE\u4EF6\u5237\u65B0\u4E0D\u4F1A\u8986\u76D6") }, "\u25CF") : null), /* @__PURE__ */ React3.createElement(
      "textarea",
      {
        className: `msn-textarea ${manual("description")}`,
        placeholder: tr("\u8FD9\u5C01\u90AE\u4EF6\u8BB2\u4E86\u4EC0\u4E48\u3001\u6709\u54EA\u4E9B\u5173\u952E\u4FE1\u606F"),
        value: description,
        maxLength: 3e3,
        onChange: (event) => setDescription(event.target.value),
        onBlur: commitDescription,
        onKeyDown: (event) => {
          if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
            event.preventDefault();
            event.target.blur();
          }
        }
      }
    ))), /* @__PURE__ */ React3.createElement("div", { style: { display: "flex", justifyContent: "flex-end", marginTop: 6 } }, /* @__PURE__ */ React3.createElement("span", { style: { color: "var(--msn-faint)", fontSize: 10 } }, saving ? tr("\u4FDD\u5B58\u4E2D\u2026") : tr("\u6807\u9898\uFF1D\u8981\u505A\u7684\u4E8B \xB7 \u6458\u8981\uFF1D\u90AE\u4EF6\u5185\u5BB9\u603B\u7ED3 \xB7 \u5168\u6587\u70B9\u4E0A\u65B9\u94FE\u63A5")))),
    note.latestProgress ? /* @__PURE__ */ React3.createElement("div", { className: "msn-inline-progress" }, tf("\u6700\u65B0\u8FDB\u5C55\uFF08{time}\uFF09\uFF1A{progress}", { time: formatDateTime(note.latestUpdateAt), progress: note.latestProgress })) : null,
    /* @__PURE__ */ React3.createElement("div", { className: "msn-card-foot", onClick: (event) => event.stopPropagation() }, /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-btn small",
        disabled: busy !== null || isDone,
        title: actionLabel,
        onClick: () => void onStatus(note.id, nextStatus, note.rev)
      },
      isDone ? /* @__PURE__ */ React3.createElement(CheckIcon, { size: 13 }) : nextStatus === "done" ? /* @__PURE__ */ React3.createElement(CheckIcon, { size: 13 }) : /* @__PURE__ */ React3.createElement(SyncIcon, { size: 12 }),
      isDone ? tr("\u5DF2\u5B8C\u6210") : actionLabel
    ), /* @__PURE__ */ React3.createElement("span", { className: "spacer" }), /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-btn ghost small icon",
        title: tr("\u5220\u9664\u4FBF\u7B7E"),
        "aria-label": tr("\u5220\u9664\u4FBF\u7B7E"),
        onClick: () => props.onDelete(note)
      },
      /* @__PURE__ */ React3.createElement(TrashIcon, { size: 14 })
    ))
  );
}
function LeftRail({
  state,
  closed,
  onToggle,
  onSync,
  busy,
  onSetup,
  onDemo,
  onFocusNote,
  onPending,
  onOpenDetail,
  onDeleteEmail
}) {
  const { emails, pending, stats, config } = state;
  const syncing = busy === "sync" || state.sync.syncing;
  const noteById = useMemo2(() => {
    const map = /* @__PURE__ */ new Map();
    for (const note of [...state.notes, ...state.doneNotes]) map.set(note.id, note);
    return map;
  }, [state.notes, state.doneNotes]);
  return /* @__PURE__ */ React3.createElement("aside", { className: `msn-left ${closed ? "closed" : ""}` }, /* @__PURE__ */ React3.createElement("div", { className: "msn-left-head" }, /* @__PURE__ */ React3.createElement(
    "button",
    {
      type: "button",
      className: "msn-btn ghost small icon",
      onClick: onToggle,
      title: closed ? tr("\u5C55\u5F00\u90AE\u4EF6\u52A8\u6001") : tr("\u6298\u53E0\u90AE\u4EF6\u52A8\u6001"),
      "aria-label": closed ? tr("\u5C55\u5F00\u90AE\u4EF6\u52A8\u6001") : tr("\u6298\u53E0\u90AE\u4EF6\u52A8\u6001")
    },
    closed ? /* @__PURE__ */ React3.createElement(ExpandIcon, { size: 14 }) : /* @__PURE__ */ React3.createElement(CollapseIcon, { size: 14 })
  ), /* @__PURE__ */ React3.createElement("div", { className: "msn-left-head-title" }, tr("\u90AE\u4EF6\u52A8\u6001")), !closed ? /* @__PURE__ */ React3.createElement(
    "button",
    {
      type: "button",
      className: "msn-btn ghost small icon",
      onClick: onSync,
      disabled: syncing || !config.imapHost,
      title: tr("\u62C9\u53D6\u6700\u65B0\u90AE\u4EF6"),
      "aria-label": tr("\u62C9\u53D6\u6700\u65B0\u90AE\u4EF6")
    },
    syncing ? /* @__PURE__ */ React3.createElement(Spinner, null) : /* @__PURE__ */ React3.createElement(SyncIcon, { size: 13 })
  ) : null), closed ? /* @__PURE__ */ React3.createElement("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 8, paddingTop: 10, color: "var(--msn-muted)" } }, /* @__PURE__ */ React3.createElement("span", { className: "msn-rail-label", "aria-hidden": "true" }, tr("\u90AE\u4EF6")), /* @__PURE__ */ React3.createElement("span", { className: "msn-count" }, stats.todo + stats.in_progress), pending.length > 0 ? /* @__PURE__ */ React3.createElement("span", { className: "msn-rail-count", title: tr("\u5F85\u786E\u8BA4\u7684\u65B0\u8FDB\u5C55") }, pending.length) : null) : /* @__PURE__ */ React3.createElement("div", { className: "msn-left-body" }, pending.length > 0 ? /* @__PURE__ */ React3.createElement("div", { className: "msn-section" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-section-head" }, tr("\u5F85\u786E\u8BA4\u7684\u65B0\u8FDB\u5C55"), /* @__PURE__ */ React3.createElement("span", { className: "msn-count" }, pending.length)), pending.map((item) => /* @__PURE__ */ React3.createElement("div", { className: "msn-pending", key: item.id }, /* @__PURE__ */ React3.createElement("div", { className: "msn-pending-title" }, item.title || item.subject), /* @__PURE__ */ React3.createElement("div", { className: "msn-pending-meta" }, item.from, " \xB7 ", formatDateTime(item.date), " \xB7 ", item.reason === "done" ? tr("\u5DF2\u5B8C\u6210\u7EBF\u7A0B") : tr("\u5DF2\u5220\u9664\u7EBF\u7A0B")), /* @__PURE__ */ React3.createElement("div", { className: "msn-pending-text" }, item.latestProgress), /* @__PURE__ */ React3.createElement("div", { className: "msn-pending-actions" }, /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small primary", onClick: () => onPending(item, "accept") }, tr("\u91CD\u65B0\u6FC0\u6D3B")), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small ghost", onClick: () => onPending(item, "dismiss") }, tr("\u5FFD\u7565")))))) : null, /* @__PURE__ */ React3.createElement("div", { className: "msn-section" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-section-head" }, tr("\u6536\u5230\u7684\u90AE\u4EF6"), /* @__PURE__ */ React3.createElement("span", { className: "msn-count" }, emails.length)), /* @__PURE__ */ React3.createElement("div", { className: "msn-section-hint" }, tr("\u6BCF\u5C01\u90AE\u4EF6\u90FD\u5728\u8FD9\u91CC\uFF1A\u5DF2\u8BC6\u522B\u7684\u53EF\u70B9\u5F00\u8DF3\u5230\u5BF9\u5E94\u4FBF\u7B7E\uFF0C\u8DF3\u8FC7\u7684\u6807\u7740\u539F\u56E0\uFF0C\u65B9\u4FBF\u4F60\u6838\u5BF9\u6709\u6CA1\u6709\u6F0F\u6D3B\u3002")), emails.length === 0 ? /* @__PURE__ */ React3.createElement("div", { className: "msn-left-empty" }, config.imapHost ? tr("\u8FD8\u6CA1\u6709\u90AE\u4EF6\u8BB0\u5F55\u3002\u70B9\u51FB\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\u62C9\u53D6\u6700\u8FD1\u7684\u90AE\u4EF6\u3002") : tr("\u914D\u7F6E\u90AE\u7BB1\u540E\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u6536\u5230\u7684\u6BCF\u4E00\u5C01\u90AE\u4EF6\u3002")) : emails.map((item) => {
    const note = item.noteId ? noteById.get(item.noteId) : void 0;
    const showDetail = () => onOpenDetail({
      id: `log-${item.id}`,
      threadKey: "",
      emailSubject: item.subject,
      emailFrom: item.from,
      emailFromName: "",
      emailDate: item.date,
      messageId: "",
      folder: "",
      uid: 0,
      uidValidity: 0,
      title: item.subject,
      description: trServer(item.reason),
      summary: trServer(item.reason),
      // 真实正文优先；旧记录没有正文时退回识别原因，至少不会显示空白。
      emailText: item.body || trServer(item.reason),
      deadline: "",
      priority: "low",
      status: "todo",
      manualFields: [],
      hasUpdate: false,
      latestProgress: "",
      latestUpdateAt: "",
      createdAt: item.createdAt,
      updatedAt: item.createdAt,
      doneAt: "",
      rev: 0
    });
    return /* @__PURE__ */ React3.createElement("div", { className: "msn-log-item", key: item.id }, /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-log-main",
        onClick: () => {
          if (note) onFocusNote(note.id);
          else showDetail();
        },
        title: `${item.subject || tr("(\u65E0\u4E3B\u9898)")}
${item.from}
${formatDateTime(item.date)}
${trServer(item.reason)}`
      },
      /* @__PURE__ */ React3.createElement("div", { className: "msn-log-top" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-log-subject" }, item.subject || tr("(\u65E0\u4E3B\u9898)")), /* @__PURE__ */ React3.createElement("span", { className: `msn-log-tag ${item.action ? "action" : "skip"}` }, item.action ? tr("\u5DF2\u8BC6\u522B") : tr("\u5DF2\u8DF3\u8FC7"))),
      /* @__PURE__ */ React3.createElement("div", { className: "msn-log-meta" }, /* @__PURE__ */ React3.createElement("span", null, item.from || tr("(\u672A\u77E5\u53D1\u4EF6\u4EBA)")), /* @__PURE__ */ React3.createElement("span", null, "\xB7"), /* @__PURE__ */ React3.createElement("span", null, formatDateTime(item.date)), /* @__PURE__ */ React3.createElement("span", null, "\xB7"), /* @__PURE__ */ React3.createElement("span", { className: "msn-log-reason-inline" }, trServer(item.reason)))
    ), /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: `msn-log-full ${item.action ? "action" : "skip"}`,
        title: item.action ? tr("\u67E5\u770B\u90AE\u4EF6\u5168\u6587\uFF08\u5DF2\u8BC6\u522B\uFF0C\u6838\u5BF9\u4FBF\u7B7E\u5185\u5BB9\uFF09") : tr("\u67E5\u770B\u90AE\u4EF6\u5168\u6587\uFF08\u6838\u5BF9\u662F\u5426\u6709\u6F0F\u6389\u7684\u5F85\u529E\uFF09"),
        onClick: showDetail
      },
      tr("\u5168\u6587")
    ), /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-btn ghost small icon msn-log-delete",
        title: tr("\u4ECE\u90AE\u4EF6\u52A8\u6001\u4E2D\u79FB\u9664\uFF08\u4E0D\u5F71\u54CD\u90AE\u7BB1\u548C\u4FBF\u7B7E\uFF09"),
        "aria-label": tf("\u5220\u9664\u90AE\u4EF6\u8BB0\u5F55\uFF1A{subject}", { subject: item.subject || tr("(\u65E0\u4E3B\u9898)") }),
        onClick: () => onDeleteEmail(item)
      },
      /* @__PURE__ */ React3.createElement(TrashIcon, { size: 12 })
    ));
  })), /* @__PURE__ */ React3.createElement("div", { className: "msn-section", style: { borderTop: "1px solid var(--msn-line-soft)", paddingTop: 10 } }, /* @__PURE__ */ React3.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" } }, /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", onClick: onSetup }, /* @__PURE__ */ React3.createElement(SettingsIcon, { size: 12 }), tr("\u8BBE\u7F6E")), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", onClick: onDemo }, /* @__PURE__ */ React3.createElement(SparkIcon, { size: 12 }), tr("\u793A\u4F8B\u6570\u636E"))), /* @__PURE__ */ React3.createElement("div", { style: { color: "var(--msn-faint)", fontSize: 10, marginTop: 8, lineHeight: 1.6 } }, config.email ? tf("\u90AE\u7BB1 {email}", { email: config.email }) : tr("\u5C1A\u672A\u586B\u5199\u90AE\u7BB1"), /* @__PURE__ */ React3.createElement("br", null), tr("\u6765\u6E90\uFF1AIMAP \u90AE\u7BB1\uFF08\u70B9\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\u624B\u52A8\u62C9\u53D6\uFF09")))));
}
function ConfigForm({
  initial,
  submitLabel,
  showAutoOpen,
  busy,
  onSubmit,
  onTest,
  onCancel,
  onDemo,
  onResetDemo,
  onResetAccount,
  error,
  boardPanel,
  accountsPanel
}) {
  const [form, setForm] = useState2(initial);
  const [testing, setTesting] = useState2(false);
  const [test, setTest] = useState2(null);
  const [notifyEnabled, setNotifyEnabled] = useState2(
    () => window.localStorage.getItem(NOTIFY_KEY) === "1"
  );
  const toggleNotify = async (next) => {
    if (next && "Notification" in window && Notification.permission === "default") {
      const granted = await Notification.requestPermission();
      if (granted !== "granted") {
        setNotifyEnabled(false);
        window.localStorage.setItem(NOTIFY_KEY, "0");
        return;
      }
    }
    setNotifyEnabled(next);
    window.localStorage.setItem(NOTIFY_KEY, next ? "1" : "0");
  };
  const set = (key, value) => {
    setForm((current2) => ({ ...current2, [key]: value }));
  };
  return /* @__PURE__ */ React3.createElement(
    "form",
    {
      onSubmit: (event) => {
        event.preventDefault();
        onSubmit(form);
      }
    },
    /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-body" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-save-inline" }, /* @__PURE__ */ React3.createElement("button", { type: "submit", className: "msn-btn primary", disabled: busy !== null }, busy !== null ? /* @__PURE__ */ React3.createElement(Spinner, null) : null, submitLabel), /* @__PURE__ */ React3.createElement("span", { className: "msn-banner-text" }, tr("\u586B\u5B8C\u70B9\u8FD9\u91CC\u4FDD\u5B58"))), /* @__PURE__ */ React3.createElement("div", { className: "msn-banner", style: { margin: "0 -18px 12px", borderTop: "1px solid var(--msn-line-soft)" } }, /* @__PURE__ */ React3.createElement(MailIcon, { size: 14 }), /* @__PURE__ */ React3.createElement("span", { className: "msn-banner-text" }, tr("\u8BBE\u7F6E\u4E00\u6B21\u90AE\u7BB1\u540E\uFF0C\u70B9\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\u5C31\u4F1A\u76F4\u63A5\u8FDE\u90AE\u7BB1\u62C9\u53D6\u6700\u8FD1\u7684\u90AE\u4EF6\u5E76\u751F\u6210\u5F85\u529E\u3002\u5BC6\u7801\u53EA\u4FDD\u5B58\u5728\u672C\u673A SQLite\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\uFF0C\u4E5F\u4E0D\u4F1A\u5199\u8FDB\u4EE3\u7801\u3002"))), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-section", style: { marginTop: 0, paddingTop: 0, borderTop: 0 } }, tr("\u90AE\u7BB1\u8FDE\u63A5\uFF08IMAP\uFF09")), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-grid" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-form-field full" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "msn-email" }, tr("\u90AE\u7BB1\u5730\u5740")), /* @__PURE__ */ React3.createElement(
      "input",
      {
        id: "msn-email",
        type: "email",
        autoComplete: "username",
        placeholder: "you@example.com",
        value: form.email,
        onChange: (event) => set("email", event.target.value)
      }
    )), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-field" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "msn-imap-host" }, tr("IMAP \u670D\u52A1\u5668")), /* @__PURE__ */ React3.createElement(
      "input",
      {
        id: "msn-imap-host",
        placeholder: "imap.example.com",
        value: form.imapHost,
        onChange: (event) => set("imapHost", event.target.value)
      }
    )), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-field" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "msn-imap-port" }, tr("\u7AEF\u53E3")), /* @__PURE__ */ React3.createElement(
      "input",
      {
        id: "msn-imap-port",
        inputMode: "numeric",
        placeholder: "993",
        value: form.imapPort,
        onChange: (event) => set("imapPort", event.target.value)
      }
    )), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-field full" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "msn-imap-password" }, tr("\u5E94\u7528\u4E13\u7528\u5BC6\u7801\uFF08\u6388\u6743\u7801\uFF09")), /* @__PURE__ */ React3.createElement(
      "input",
      {
        id: "msn-imap-password",
        type: "password",
        autoComplete: "new-password",
        placeholder: initial.imapHost ? tr("\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u8868\u793A\u4E0D\u4FEE\u6539") : tr("\u5728\u90AE\u7BB1\u7F51\u9875\u7248\u8BBE\u7F6E\u91CC\u751F\u6210"),
        value: form.imapPassword,
        onChange: (event) => set("imapPassword", event.target.value)
      }
    ), /* @__PURE__ */ React3.createElement("span", { className: "hint" }, tr("\u4E0D\u8981\u7528\u767B\u5F55\u5BC6\u7801\u3002QQ/163/\u4F01\u4E1A\u90AE\u7BB1\u9700\u8981\u5728\u7F51\u9875\u7248\u91CC\u751F\u6210\u300C\u6388\u6743\u7801 / \u5E94\u7528\u4E13\u7528\u5BC6\u7801\u300D\u3002"))), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-field" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "msn-window-days" }, tr("\u62C9\u53D6\u8303\u56F4\uFF08\u5929\uFF09")), /* @__PURE__ */ React3.createElement(
      "input",
      {
        id: "msn-window-days",
        inputMode: "numeric",
        value: form.windowDays,
        onChange: (event) => set("windowDays", event.target.value)
      }
    )), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-field" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "msn-max-mails" }, tr("\u5355\u6B21\u4E0A\u9650\uFF08\u5C01\uFF09")), /* @__PURE__ */ React3.createElement(
      "input",
      {
        id: "msn-max-mails",
        inputMode: "numeric",
        value: form.maxMails,
        onChange: (event) => set("maxMails", event.target.value)
      }
    )), /* @__PURE__ */ React3.createElement("label", { className: "msn-toggle-row" }, /* @__PURE__ */ React3.createElement("input", { type: "checkbox", checked: form.imapSecure, onChange: (e) => set("imapSecure", e.target.checked) }), tr("\u4F7F\u7528\u9690\u5F0F TLS\uFF08993 \u7AEF\u53E3\u901A\u5E38\u52FE\u9009\uFF1B143 \u7AEF\u53E3\u8BF7\u53D6\u6D88\uFF09")), /* @__PURE__ */ React3.createElement("label", { className: "msn-toggle-row" }, /* @__PURE__ */ React3.createElement("input", { type: "checkbox", checked: form.imapRejectUnauthorized, onChange: (e) => set("imapRejectUnauthorized", e.target.checked) }), tr("\u6821\u9A8C\u8BC1\u4E66\uFF08\u81EA\u7B7E\u540D\u8BC1\u4E66\u53EF\u53D6\u6D88\uFF0C\u4E0D\u63A8\u8350\uFF09"))), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-section" }, tr("\u81EA\u52A8\u540C\u6B65")), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-grid" }, /* @__PURE__ */ React3.createElement("label", { className: "msn-toggle-row" }, /* @__PURE__ */ React3.createElement("input", { type: "checkbox", checked: form.autoSync, onChange: (e) => set("autoSync", e.target.checked) }), tr("\u5F00\u542F\u540E\u6309\u95F4\u9694\u81EA\u52A8\u62C9\u53D6\u90AE\u4EF6\uFF08\u9ED8\u8BA4\u5173\u95ED\uFF0C\u53EF\u968F\u65F6\u624B\u52A8\u62C9\u53D6\uFF09")), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-field" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "msn-sync-interval" }, tr("\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09")), /* @__PURE__ */ React3.createElement(
      "input",
      {
        id: "msn-sync-interval",
        inputMode: "numeric",
        placeholder: "60",
        value: form.syncIntervalMin,
        onChange: (event) => set("syncIntervalMin", event.target.value)
      }
    ), /* @__PURE__ */ React3.createElement("span", { className: "hint" }, tr("\u6700\u5C0F 1 \u5206\u949F\u3002\u5F00\u542F\u81EA\u52A8\u540C\u6B65\u540E\u624D\u751F\u6548\u3002")))), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-section" }, tr("\u4EFB\u52A1\u8BC6\u522B\u65B9\u5F0F\uFF08\u5927\u6A21\u578B\uFF09")), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-grid" }, /* @__PURE__ */ React3.createElement("label", { className: "msn-toggle-row" }, /* @__PURE__ */ React3.createElement("input", { type: "checkbox", checked: form.llmEnabled, onChange: (e) => set("llmEnabled", e.target.checked) }), tr("\u542F\u7528\u5927\u6A21\u578B\u8BC6\u522B\uFF08\u672A\u586B\u5199\u6216\u672A\u542F\u7528\u65F6\u81EA\u52A8\u4F7F\u7528\u89C4\u5219\u6A21\u5F0F\uFF09")), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-field full" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "msn-llm-base" }, tr("API \u5730\u5740\uFF08OpenAI \u517C\u5BB9\uFF09")), /* @__PURE__ */ React3.createElement(
      "input",
      {
        id: "msn-llm-base",
        placeholder: "https://api.deepseek.com/v1",
        value: form.llmBaseUrl,
        onChange: (event) => set("llmBaseUrl", event.target.value)
      }
    ), /* @__PURE__ */ React3.createElement("span", { className: "hint" }, tr("\u4F8B\u5982 DeepSeek\uFF1Ahttps://api.deepseek.com/v1\uFF1B\u7559\u7A7A\u5219\u4E0D\u7528\u5927\u6A21\u578B\u3002"))), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-field" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "msn-llm-model" }, tr("\u6A21\u578B\u540D\u79F0")), /* @__PURE__ */ React3.createElement(
      "input",
      {
        id: "msn-llm-model",
        placeholder: "deepseek-chat",
        value: form.llmModel,
        onChange: (event) => set("llmModel", event.target.value)
      }
    )), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-field" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "msn-llm-key" }, "API Key"), /* @__PURE__ */ React3.createElement(
      "input",
      {
        id: "msn-llm-key",
        type: "password",
        autoComplete: "new-password",
        placeholder: initial.llmBaseUrl ? tr("\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u8868\u793A\u4E0D\u4FEE\u6539") : "sk-...",
        value: form.llmApiKey,
        onChange: (event) => set("llmApiKey", event.target.value)
      }
    ))), /* @__PURE__ */ React3.createElement("div", { className: "msn-banner", style: { margin: "0 0 10px" } }, /* @__PURE__ */ React3.createElement(AlertIcon, { size: 14 }), /* @__PURE__ */ React3.createElement("span", { className: "msn-banner-text" }, tf("\u5F53\u524D\u8BC6\u522B\u65B9\u5F0F\uFF1A{mode}\u3002", { mode: form.llmEnabled && form.llmBaseUrl.trim() ? tr("\u5927\u6A21\u578B\uFF08\u8C03\u7528\u5931\u8D25\u4F1A\u81EA\u52A8\u964D\u7EA7\u4E3A\u89C4\u5219\u6A21\u5F0F\uFF09") : tr("\u89C4\u5219\u6A21\u5F0F") }), tr("\u89C4\u5219\u6A21\u5F0F\u6309\u884C\u52A8\u8BCD\uFF08\u8BF7\u3001\u9EBB\u70E6\u3001\u9700\u8981\u3001deadline\u3001\u524D\u5B8C\u6210\u3001\u56DE\u590D\u3001please\u3001ASAP \u7B49\uFF09\u5224\u65AD\u5F85\u529E\uFF0C\u4E0D\u8054\u7F51\u3001\u4E0D\u9700\u8981 Key\u3002"), tr("API Key \u53EA\u4FDD\u5B58\u5728\u672C\u673A SQLite\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002"))), showAutoOpen ? /* @__PURE__ */ React3.createElement("label", { className: "msn-toggle-row", style: { marginTop: 12 } }, /* @__PURE__ */ React3.createElement(
      "input",
      {
        type: "checkbox",
        checked: form.autoOpen,
        onChange: (event) => set("autoOpen", event.target.checked)
      }
    ), tr("\u542F\u52A8\u65F6\u5982\u679C\u6CA1\u6709\u6253\u5F00\u5176\u4ED6\u9762\u677F\uFF0C\u81EA\u52A8\u6253\u5F00\u4FBF\u7B7E\u5899")) : null, test ? /* @__PURE__ */ React3.createElement("div", { className: `msn-test-result ${test.ok ? "ok" : "fail"}` }, test.ok ? "\u2713 " : "\xD7 ", test.text) : null, error ? /* @__PURE__ */ React3.createElement("div", { className: "msn-test-result fail" }, error) : null, /* @__PURE__ */ React3.createElement("label", { className: "msn-toggle-row", title: tr("\u6709\u65B0\u90AE\u4EF6\u751F\u6210\u5F85\u529E\u65F6\uFF0C\u5F39\u4E00\u6761\u7CFB\u7EDF\u901A\u77E5\uFF08\u9700\u8981\u6D4F\u89C8\u5668\u6388\u6743\uFF09") }, /* @__PURE__ */ React3.createElement(
      "input",
      {
        type: "checkbox",
        checked: notifyEnabled,
        onChange: (event) => void toggleNotify(event.target.checked)
      }
    ), tr("\u65B0\u5F85\u529E\u65F6\u5F39\u684C\u9762\u901A\u77E5")), accountsPanel, boardPanel),
    /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-foot" }, /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-btn",
        disabled: testing || busy !== null,
        onClick: async () => {
          setTesting(true);
          setTest(null);
          try {
            await onTest(form);
          } finally {
            setTesting(false);
          }
        }
      },
      testing ? /* @__PURE__ */ React3.createElement(Spinner, null) : null,
      testing ? tr("\u6D4B\u8BD5\u4E2D\u2026") : tr("\u6D4B\u8BD5\u8FDE\u63A5")
    ), onDemo ? /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn ghost", disabled: busy !== null, onClick: onDemo }, /* @__PURE__ */ React3.createElement(SparkIcon, { size: 13 }), tr("\u7528\u793A\u4F8B\u6570\u636E\u6F14\u793A")) : null, /* @__PURE__ */ React3.createElement("span", { className: "spacer" }), onResetDemo ? /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn ghost small danger", onClick: onResetDemo }, tr("\u6E05\u7406\u793A\u4F8B")) : null, onResetAccount ? /* @__PURE__ */ React3.createElement(
      "button",
      {
        type: "button",
        className: "msn-btn ghost small danger",
        title: tr("\u6E05\u7A7A\u4FBF\u7B7E\u3001\u65E5\u5FD7\u3001\u53BB\u91CD\u8BB0\u5F55\u4E0E\u5DF2\u4FDD\u5B58\u7684\u90AE\u7BB1/\u6A21\u578B\u51ED\u636E"),
        onClick: onResetAccount
      },
      tr("\u65AD\u5F00\u90AE\u7BB1\u5E76\u6E05\u7A7A\u6570\u636E")
    ) : null, onCancel ? /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn", onClick: onCancel }, tr("\u53D6\u6D88")) : null, /* @__PURE__ */ React3.createElement("button", { type: "submit", className: "msn-btn primary", disabled: busy !== null }, busy !== null ? /* @__PURE__ */ React3.createElement(Spinner, null) : null, submitLabel))
  );
}
function Onboarding({
  config,
  busy,
  error,
  onSubmit,
  onTest,
  onDemo,
  onDismiss
}) {
  const dialogRef = useDialogBehavior(onDismiss);
  return /* @__PURE__ */ React3.createElement("div", { className: "msn-overlay" }, /* @__PURE__ */ React3.createElement("div", { ref: dialogRef, tabIndex: -1, className: "msn-dialog wide", role: "dialog", "aria-modal": "true", "aria-label": tr("\u6B22\u8FCE\u4F7F\u7528\u90AE\u4EF6\u4FBF\u7B7E") }, /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-head" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-brand-mark", style: { width: 38, height: 38 } }, /* @__PURE__ */ React3.createElement(NoteIcon, { size: 21 })), /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-head-text" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-title" }, tr("\u628A\u9700\u8981\u4F60\u5904\u7406\u7684\u90AE\u4EF6\uFF0C\u8D34\u6210\u4E00\u5899\u4FBF\u7B7E")), /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-sub" }, tr("\u8BBE\u7F6E\u4E00\u6B21\u90AE\u7BB1\u540E\uFF0C\u70B9\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\u5C31\u80FD\u628A\u6700\u8FD1\u9700\u8981\u4F60\u5904\u7406\u7684\u90AE\u4EF6\u53D8\u6210\u4FBF\u7B7E\uFF1B\u4E5F\u53EF\u4EE5\u5148\u770B\u793A\u4F8B\u6570\u636E\u3002\u6240\u6709\u5185\u5BB9\u53EA\u4FDD\u5B58\u5728\u672C\u673A\uFF0C\u624B\u52A8\u4FEE\u6539\u4E0D\u4F1A\u88AB\u540E\u7EED\u62C9\u53D6\u8986\u76D6\u3002"))), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn ghost small icon", onClick: onDismiss, "aria-label": tr("\u5173\u95ED\u5F15\u5BFC") }, /* @__PURE__ */ React3.createElement(CloseIcon, { size: 14 }))), /* @__PURE__ */ React3.createElement(
    ConfigForm,
    {
      initial: configToForm(config),
      submitLabel: tr("\u4FDD\u5B58\u5E76\u5F00\u59CB"),
      showAutoOpen: true,
      busy,
      error,
      onSubmit,
      onTest,
      onDemo
    }
  )));
}
function SettingsDialog({
  config,
  busy,
  error,
  boardColors,
  boardStatuses,
  onRestoreBoardDefaults,
  onSubmit,
  onTest,
  onCancel,
  onDemo,
  onResetDemo,
  onResetAccount,
  onAddAccount,
  onRemoveAccount,
  onToast
}) {
  const dialogRef = useDialogBehavior(onCancel);
  const accounts = config.accounts ?? [];
  const [acc, setAcc] = useState2({ email: "", imapHost: "", imapPort: "993", password: "" });
  const setAccField = (key, value) => {
    setAcc((current2) => ({ ...current2, [key]: value }));
  };
  return /* @__PURE__ */ React3.createElement("div", { className: "msn-overlay", onMouseDown: (event) => {
    if (event.target === event.currentTarget) onCancel();
  } }, /* @__PURE__ */ React3.createElement("div", { ref: dialogRef, tabIndex: -1, className: "msn-dialog wide", role: "dialog", "aria-modal": "true", "aria-label": tr("\u90AE\u7BB1\u4E0E\u8BC6\u522B\u8BBE\u7F6E") }, /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-head" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-brand-mark", style: { width: 34, height: 34 } }, /* @__PURE__ */ React3.createElement(SettingsIcon, { size: 18 })), /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-head-text" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-title" }, tr("\u8BBE\u7F6E")), /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-sub" }, tr("\u4FEE\u6539\u540E\u7ACB\u5373\u751F\u6548\uFF1B\u672C\u63D2\u4EF6\u4E0D\u4FDD\u5B58\u90AE\u7BB1\u5BC6\u7801\u6216 API Key\u3002"))), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn ghost small icon", onClick: onCancel, "aria-label": tr("\u5173\u95ED\u8BBE\u7F6E") }, /* @__PURE__ */ React3.createElement(CloseIcon, { size: 14 }))), /* @__PURE__ */ React3.createElement(
    ConfigForm,
    {
      initial: configToForm(config),
      submitLabel: tr("\u4FDD\u5B58\u8BBE\u7F6E"),
      showAutoOpen: true,
      busy,
      error,
      onSubmit: (form) => {
        window.localStorage.setItem("msn:auto-open", form.autoOpen ? "1" : "0");
        onSubmit(form);
      },
      onTest,
      onCancel,
      onDemo,
      onResetDemo: () => {
        onResetDemo();
        onToast(tr("\u5DF2\u6E05\u7406\u793A\u4F8B\u4FBF\u7B7E"));
      },
      onResetAccount,
      accountsPanel: /* @__PURE__ */ React3.createElement("div", { className: "msn-settings-extra" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-settings-extra-head" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-settings-extra-title" }, tr("\u591A\u8D26\u53F7")), /* @__PURE__ */ React3.createElement("span", { className: "msn-settings-extra-note" }, tr("\u989D\u5916\u90AE\u7BB1\u4F1A\u548C\u4E3B\u8D26\u53F7\u4E00\u8D77\u62C9\u53D6\uFF1B\u4FBF\u7B7E\u6309\u8D26\u53F7\u533A\u5206\u7EBF\u7A0B\uFF0C\u4E92\u4E0D\u8986\u76D6\u3002"))), accounts.length === 0 ? /* @__PURE__ */ React3.createElement("div", { className: "msn-settings-extra-note" }, tr("\u8FD8\u6CA1\u6709\u989D\u5916\u8D26\u53F7\uFF0C\u5F53\u524D\u53EA\u7528\u4E0A\u65B9\u7684\u4E3B\u8D26\u53F7\u3002")) : /* @__PURE__ */ React3.createElement("div", { className: "msn-account-list" }, accounts.map((account) => /* @__PURE__ */ React3.createElement("div", { key: account.id, className: "msn-account-row" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-account-email" }, account.email), /* @__PURE__ */ React3.createElement("span", { className: "msn-account-host" }, account.imapHost, ":", account.imapPort), /* @__PURE__ */ React3.createElement(
        "button",
        {
          type: "button",
          className: "msn-btn ghost small danger",
          onClick: () => void onRemoveAccount(account.id)
        },
        tr("\u79FB\u9664")
      )))), /* @__PURE__ */ React3.createElement("div", { className: "msn-form-grid" }, /* @__PURE__ */ React3.createElement("label", null, tr("\u90AE\u7BB1\u5730\u5740"), /* @__PURE__ */ React3.createElement(
        "input",
        {
          value: acc.email,
          onChange: (event) => setAccField("email", event.target.value),
          placeholder: "name@example.com"
        }
      )), /* @__PURE__ */ React3.createElement("label", null, tr("IMAP \u670D\u52A1\u5668"), /* @__PURE__ */ React3.createElement(
        "input",
        {
          value: acc.imapHost,
          onChange: (event) => setAccField("imapHost", event.target.value),
          placeholder: "imap.qq.com"
        }
      )), /* @__PURE__ */ React3.createElement("label", null, tr("\u7AEF\u53E3"), /* @__PURE__ */ React3.createElement(
        "input",
        {
          value: acc.imapPort,
          onChange: (event) => setAccField("imapPort", event.target.value),
          placeholder: "993"
        }
      )), /* @__PURE__ */ React3.createElement("label", null, tr("\u5E94\u7528\u4E13\u7528\u5BC6\u7801"), /* @__PURE__ */ React3.createElement(
        "input",
        {
          type: "password",
          value: acc.password,
          onChange: (event) => setAccField("password", event.target.value),
          placeholder: tr("\u4E0D\u5199\u5165\u914D\u7F6E\uFF0C\u53EA\u52A0\u5BC6\u5B58\u672C\u673A")
        }
      ))), /* @__PURE__ */ React3.createElement("div", { className: "msn-account-actions" }, /* @__PURE__ */ React3.createElement(
        "button",
        {
          type: "button",
          className: "msn-btn small",
          disabled: busy !== null,
          onClick: () => {
            if (!acc.email || !acc.imapHost || !acc.password) {
              onToast(tr("\u8BF7\u586B\u5199\u90AE\u7BB1\u5730\u5740\u3001IMAP \u670D\u52A1\u5668\u548C\u5BC6\u7801"), "error");
              return;
            }
            void onAddAccount({
              email: acc.email,
              imapHost: acc.imapHost,
              imapPort: Number(acc.imapPort) || 993,
              imapSecure: (Number(acc.imapPort) || 993) === 993,
              password: acc.password
            }).then(() => setAcc({ email: "", imapHost: "", imapPort: "993", password: "" }));
          }
        },
        tr("\u6DFB\u52A0\u8D26\u53F7")
      ))),
      boardPanel: /* @__PURE__ */ React3.createElement("div", { className: "msn-settings-extra" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-settings-extra-head" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-settings-extra-title" }, tr("\u5907\u5FD8\u5F55")), /* @__PURE__ */ React3.createElement("span", { className: "msn-settings-extra-note" }, tr("\u53EA\u8BFB\u5C55\u793A\u5F53\u524D\u751F\u6548\u7684\u8272\u677F\u4E0E\u72B6\u6001\uFF1B\u9700\u8981\u81EA\u5B9A\u4E49\u65F6\u7F16\u8F91\u672C\u673A\u914D\u7F6E\u6587\u4EF6\u7684"), tr("boardNoteColors / boardNoteStatuses \u5B57\u6BB5\u3002"))), /* @__PURE__ */ React3.createElement("div", { className: "msn-settings-row" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-label" }, tr("\u8272\u677F")), /* @__PURE__ */ React3.createElement("div", { className: "msn-swatches" }, boardColors.colors.map((option) => /* @__PURE__ */ React3.createElement(
        "span",
        {
          key: option.key,
          className: "msn-swatch",
          style: { background: option.background },
          title: option.label
        }
      ))), /* @__PURE__ */ React3.createElement("span", { className: "grow" }), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", onClick: onRestoreBoardDefaults }, tr("\u6062\u590D\u9ED8\u8BA4"))), /* @__PURE__ */ React3.createElement("div", { className: "msn-settings-row" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-label" }, tr("\u72B6\u6001")), /* @__PURE__ */ React3.createElement("div", { className: "msn-settings-status" }, boardStatuses.map((option) => /* @__PURE__ */ React3.createElement(
        "span",
        {
          key: option.key,
          className: "msn-settings-status-item",
          "data-tone": option.tone,
          title: option.key
        },
        option.label
      )))), boardColors.locked ? /* @__PURE__ */ React3.createElement("div", { className: "msn-settings-hint" }, tr("\u8272\u677F\u88AB\u914D\u7F6E\u6E05\u7A7A\uFF0C\u989C\u8272\u5DF2\u9501\u5B9A\u4E3A\u9ED8\u8BA4\u9996\u8272\u3002")) : null)
    }
  )));
}
function ConfirmDialog({ confirm, onCancel }) {
  const dialogRef = useDialogBehavior(onCancel);
  return /* @__PURE__ */ React3.createElement("div", { className: "msn-overlay", onMouseDown: (event) => {
    if (event.target === event.currentTarget) onCancel();
  } }, /* @__PURE__ */ React3.createElement("div", { ref: dialogRef, tabIndex: -1, className: "msn-dialog", style: { width: "min(430px, 100%)" }, role: "dialog", "aria-modal": "true", "aria-label": tr("\u786E\u8BA4\u5220\u9664") }, /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-head" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-brand-mark", style: { width: 32, height: 32, background: "rgba(214,69,69,.1)", color: "var(--msn-danger)" } }, /* @__PURE__ */ React3.createElement(TrashIcon, { size: 17 })), /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-head-text" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-title" }, confirm.title), /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-sub" }, confirm.text))), /* @__PURE__ */ React3.createElement("div", { className: "msn-dialog-foot" }, /* @__PURE__ */ React3.createElement("span", { className: "spacer" }), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn", onClick: onCancel }, tr("\u53D6\u6D88")), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn primary", style: { background: "var(--msn-danger)", borderColor: "var(--msn-danger)" }, onClick: confirm.onConfirm }, tr("\u786E\u8BA4\u5220\u9664")))));
}
function cssEscape(value) {
  const safe = window.CSS;
  return safe?.escape ? safe.escape(value) : value.replace(/["\\]/g, "\\$&");
}
var ErrorBoundary = class extends React3.Component {
  constructor() {
    super(...arguments);
    __publicField(this, "state", { error: null });
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error) {
    console.error("[mail-sticky-notes] render failed", error);
  }
  render() {
    if (this.state.error) {
      return /* @__PURE__ */ React3.createElement("div", { className: "msn-crash" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-crash-title" }, tr("\u4FBF\u7B7E\u5899\u9047\u5230\u95EE\u9898")), /* @__PURE__ */ React3.createElement("div", { className: "msn-crash-text" }, tf("\u6570\u636E\u4ECD\u4FDD\u5B58\u5728\u672C\u673A\uFF0C\u6CA1\u6709\u4E22\u5931\u3002\u9519\u8BEF\u4FE1\u606F\uFF1A{error}", { error: this.state.error.message || tr("\u672A\u77E5\u9519\u8BEF") })), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn", onClick: () => this.setState({ error: null }) }, tr("\u91CD\u8BD5")));
    }
    return this.props.children;
  }
};
function BoardNotesApp({ hideBrandTitle } = {}) {
  React3.useSyncExternalStore(subscribeLang, getLang, getLang);
  const [state, setState] = useState2(null);
  const [loading, setLoading] = useState2(true);
  const [fatal, setFatal] = useState2("");
  const [busy, setBusy] = useState2(false);
  const [dialog, setDialog] = useState2(null);
  const [confirm, setConfirm] = useState2(null);
  const [toast, setToast] = useState2(null);
  const stateRef = useRef3(null);
  const gridRef = useRef3(null);
  const columns = useColumns(gridRef);
  stateRef.current = state;
  const palette = resolveBoardColors(state?.boardNoteColors);
  const statuses = resolveBoardStatuses(state?.boardNoteStatuses);
  const notify2 = useCallback((text, kind = "info") => {
    setToast({ text, kind, id: Date.now() });
  }, []);
  useEffect2(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);
  const refresh = useCallback(async (silent = true) => {
    try {
      const current2 = stateRef.current;
      const next = await getState(current2?.rev);
      if (next) {
        setState(next);
        setFatal("");
      }
    } catch (error) {
      if (!silent || !stateRef.current) setFatal(errorText(error));
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect2(() => {
    void refresh(false);
  }, [refresh]);
  useEffect2(() => {
    const timer = window.setInterval(() => {
      if (document.hidden || busy) return;
      void refresh(true);
    }, 15e3);
    return () => window.clearInterval(timer);
  }, [refresh, busy]);
  const applyState = (next) => {
    setState(next);
    setFatal("");
  };
  const doSave = async (input) => {
    const initial = dialog?.initial;
    const next = initial ? await updateBoardNote(initial.id, { ...input, status: input.status }) : await addBoardNote(input);
    applyState(next);
    notify2(initial ? tr("\u5907\u5FD8\u5F55\u5DF2\u66F4\u65B0") : tr("\u5907\u5FD8\u5F55\u5DF2\u6DFB\u52A0"));
  };
  const doPatch = (id, patch, message) => {
    setBusy(true);
    void updateBoardNote(id, patch).then((next) => {
      applyState(next);
      notify2(message);
    }).catch((error) => notify2(errorText(error), "error")).finally(() => setBusy(false));
  };
  const doSaveContent = async (id, nextContent) => {
    const content = nextContent.trim();
    if (!content) {
      notify2(tr("\u5907\u5FD8\u5F55\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A"), "error");
      return false;
    }
    const current2 = (state?.boardNotes ?? []).find((item) => item.id === id);
    if (current2 && current2.content === content) return true;
    setBusy(true);
    try {
      const next = await updateBoardNote(id, { content });
      applyState(next);
      notify2(tr("\u5907\u5FD8\u5F55\u5DF2\u66F4\u65B0"));
      return true;
    } catch (error) {
      notify2(errorText(error), "error");
      return false;
    } finally {
      setBusy(false);
    }
  };
  const doDelete = (note) => {
    setConfirm({
      title: tr("\u5220\u9664\u5907\u5FD8\u5F55\uFF1F"),
      text: tf("\u300C{excerpt}\u300D\u5C06\u88AB\u5220\u9664\uFF0C\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002", { excerpt: boardExcerpt(note.content) }),
      onConfirm: () => {
        setConfirm(null);
        setBusy(true);
        void deleteBoardNote(note.id).then((next) => {
          applyState(next);
          notify2(tr("\u5907\u5FD8\u5F55\u5DF2\u5220\u9664"));
        }).catch((error) => notify2(errorText(error), "error")).finally(() => setBusy(false));
      }
    });
  };
  if (loading && !state) {
    return /* @__PURE__ */ React3.createElement("div", { className: "msn-root" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-loading" }, /* @__PURE__ */ React3.createElement(Spinner, null), tr("\u6B63\u5728\u52A0\u8F7D\u5907\u5FD8\u5F55\u2026")));
  }
  if (!state && fatal) {
    return /* @__PURE__ */ React3.createElement("div", { className: "msn-root" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-error-screen" }, /* @__PURE__ */ React3.createElement(AlertIcon, { size: 28 }), /* @__PURE__ */ React3.createElement("div", { className: "title" }, tr("\u5907\u5FD8\u5F55\u52A0\u8F7D\u5931\u8D25")), /* @__PURE__ */ React3.createElement("div", { className: "detail" }, fatal), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn primary", onClick: () => void refresh(false) }, /* @__PURE__ */ React3.createElement(SyncIcon, { size: 14 }), tr("\u91CD\u8BD5"))));
  }
  if (!state) {
    return /* @__PURE__ */ React3.createElement("div", { className: "msn-root" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-loading" }, tr("\u6B63\u5728\u7B49\u5F85\u672C\u5730\u670D\u52A1\u2026")));
  }
  return /* @__PURE__ */ React3.createElement("div", { className: "msn-root" }, /* @__PURE__ */ React3.createElement("header", { className: "msn-topbar" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-brand" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-brand-mark" }, /* @__PURE__ */ React3.createElement(NoteIcon, { size: 19 })), /* @__PURE__ */ React3.createElement("div", { className: "msn-brand-text" }, hideBrandTitle ? null : /* @__PURE__ */ React3.createElement("div", { className: "msn-brand-title" }, tr("\u5907\u5FD8\u5F55")), /* @__PURE__ */ React3.createElement("div", { className: "msn-brand-sub" }, /* @__PURE__ */ React3.createElement("span", null, tf("\u5171 {n} \u5F20\u5361\u7247", { n: (state.boardNotes ?? []).length }))))), /* @__PURE__ */ React3.createElement("div", { className: "msn-topbar-spacer" })), /* @__PURE__ */ React3.createElement("div", { className: "msn-notes" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-notes-main", ref: gridRef }, /* @__PURE__ */ React3.createElement(
    BoardNotesView,
    {
      notes: state.boardNotes ?? [],
      colors: palette.colors,
      colorsLocked: palette.locked,
      statuses,
      busy,
      columns,
      onAdd: () => setDialog({}),
      onUpdateColor: (id, color) => doPatch(id, { color }, tr("\u989C\u8272\u5DF2\u66F4\u65B0")),
      onUpdateStatus: (id, status) => doPatch(id, { status }, tr("\u72B6\u6001\u5DF2\u66F4\u65B0")),
      onSaveContent: doSaveContent,
      onDelete: doDelete
    }
  ))), dialog ? /* @__PURE__ */ React3.createElement(
    BoardNoteDialog,
    {
      initial: dialog.initial,
      colors: palette.colors,
      colorsLocked: palette.locked,
      statuses,
      onSave: doSave,
      onClose: () => setDialog(null),
      onToast: notify2
    }
  ) : null, confirm ? /* @__PURE__ */ React3.createElement(ConfirmDialog, { confirm, onCancel: () => setConfirm(null) }) : null, toast ? /* @__PURE__ */ React3.createElement("div", { className: `msn-toast ${toast.kind === "error" ? "error" : ""}`, role: "status" }, toast.text) : null);
}
function App({ hideBrandTitle } = {}) {
  React3.useSyncExternalStore(subscribeLang, getLang, getLang);
  const [state, setState] = useState2(null);
  const [loading, setLoading] = useState2(true);
  const [fatal, setFatal] = useState2("");
  const [transientError, setTransientError] = useState2("");
  const [busy, setBusy] = useState2(null);
  const [filter, setFilter] = useState2("all");
  const [query, setQuery] = useState2("");
  const [batchMode, setBatchMode] = useState2(false);
  const [selected, setSelected] = useState2(/* @__PURE__ */ new Set());
  const [batchStatus, setBatchStatus] = useState2("done");
  const [leftClosed, setLeftClosed] = useState2(true);
  const [settingsOpen, setSettingsOpen] = useState2(false);
  const [wizardDismissed, setWizardDismissed] = useState2(false);
  const [configError, setConfigError] = useState2("");
  const [expanded, setExpanded] = useState2(/* @__PURE__ */ new Set());
  const [highlights, setHighlights] = useState2(/* @__PURE__ */ new Set());
  const [focused, setFocused] = useState2("");
  const [keyboardId, setKeyboardId] = useState2("");
  const [toast, setToast] = useState2(null);
  const [undos, setUndos] = useState2([]);
  const [, setUndoTick] = useState2(0);
  const [confirm, setConfirm] = useState2(null);
  const [detail, setDetail] = useState2(null);
  const [exportOpen, setExportOpen] = useState2(false);
  const online = useOnline();
  const [reachable, setReachable] = useState2(true);
  const stateRef = useRef3(null);
  const boardPalette = resolveBoardColors(state?.boardNoteColors);
  const boardStatuses = resolveBoardStatuses(state?.boardNoteStatuses);
  const highlightTimer = useRef3(null);
  const previousLatest = useRef3(/* @__PURE__ */ new Map());
  const knownNoteIds = useRef3(null);
  stateRef.current = state;
  const notify2 = useCallback((text, kind = "info") => {
    setToast({ text, kind, id: Date.now() });
  }, []);
  useEffect2(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);
  useEffect2(() => {
    if (undos.length === 0) return;
    const until = Math.min(...undos.map((entry) => entry.until));
    const timer = window.setTimeout(() => {
      setUndos((current2) => current2.filter((entry) => entry.until > Date.now()));
    }, Math.max(0, until - Date.now()));
    return () => window.clearTimeout(timer);
  }, [undos]);
  useEffect2(() => {
    if (undos.length === 0) return;
    const timer = window.setInterval(() => setUndoTick((value) => value + 1), 1e3);
    return () => window.clearInterval(timer);
  }, [undos.length]);
  const refresh = useCallback(async (silent = true, force = false) => {
    try {
      const current2 = stateRef.current;
      const next = await getState(force ? void 0 : current2?.rev);
      if (next) {
        setState(next);
        setTransientError("");
        setFatal("");
      }
      setReachable(true);
      return next ?? current2;
    } catch (error) {
      setReachable(false);
      const message = errorText(error);
      if (silent && stateRef.current) setTransientError(message);
      else setFatal(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect2(() => {
    void refresh(false);
  }, [refresh]);
  useEffect2(() => {
    const timer = window.setInterval(() => {
      if (document.hidden || busy !== null) return;
      void refresh(true);
    }, 15e3);
    return () => window.clearInterval(timer);
  }, [refresh, busy]);
  useEffect2(() => {
    if (!state) return;
    const all = [...state.notes, ...state.doneNotes];
    const changed = [];
    for (const note of all) {
      const previous = previousLatest.current.get(note.id);
      if (previous !== void 0 && previous !== note.latestUpdateAt) changed.push(note.id);
    }
    previousLatest.current = new Map(all.map((note) => [note.id, note.latestUpdateAt]));
    if (changed.length === 0) return;
    setHighlights((current2) => /* @__PURE__ */ new Set([...current2, ...changed]));
    if (highlightTimer.current) window.clearTimeout(highlightTimer.current);
    highlightTimer.current = window.setTimeout(() => setHighlights(/* @__PURE__ */ new Set()), 2100);
  }, [state]);
  useEffect2(() => () => {
    if (highlightTimer.current) window.clearTimeout(highlightTimer.current);
  }, []);
  useEffect2(() => {
    if (!state) return;
    const all = [...state.notes, ...state.doneNotes];
    const ids = new Set(all.map((note) => note.id));
    const previous = knownNoteIds.current;
    knownNoteIds.current = ids;
    if (!previous) return;
    const fresh = all.filter((note) => !previous.has(note.id));
    if (fresh.length === 0) return;
    if (window.localStorage.getItem(NOTIFY_KEY) !== "1") return;
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const titles = fresh.slice(0, 3).map((note) => note.title).join("\uFF1B");
    try {
      new Notification(tf("\u65B0\u589E {n} \u6761\u90AE\u4EF6\u5F85\u529E", { n: fresh.length }), { body: titles });
    } catch {
    }
  }, [state]);
  const applyState = (next) => {
    setState(next);
    setTransientError("");
  };
  const runAction = async (key, action, success) => {
    if (busy) return;
    setBusy(key);
    try {
      const next = await action();
      if (next) applyState(next);
      if (success) notify2(success);
    } catch (error) {
      const stale = error.state;
      if (stale) applyState(stale);
      notify2(errorText(error), "error");
    } finally {
      setBusy(null);
    }
  };
  const doSync = async () => {
    if (busy === "sync") return;
    setBusy("sync");
    const startedAt = Date.now();
    try {
      const result = await syncNow();
      const elapsed = Date.now() - startedAt;
      if (elapsed < 1200) await new Promise((resolve) => setTimeout(resolve, 1200 - elapsed));
      await refresh(true, true);
      if (result.ok) {
        const cap = result.remaining > 0 ? tf("\uFF1B\u53E6\u6709 {n} \u5C01\u672A\u5904\u7406\uFF08\u8FBE\u5355\u6B21\u4E0A\u9650\uFF09", { n: result.remaining }) : "";
        notify2(tf("\u62C9\u53D6\u5B8C\u6210\uFF1A\u65B0\u589E {created} \u5F20\uFF0C\u8DF3\u8FC7 {skipped} \u5C01{cap}", { created: result.created, skipped: result.skipped, cap }));
      } else {
        notify2(result.error || tr("\u62C9\u53D6\u5931\u8D25"), "error");
      }
    } catch (error) {
      notify2(errorText(error), "error");
    } finally {
      setBusy(null);
    }
  };
  const doRestoreBoardDefaults = async () => {
    try {
      const next = await saveConfig({
        boardNoteColors: DEFAULT_BOARD_COLORS,
        boardNoteStatuses: DEFAULT_BOARD_STATUSES
      });
      applyState(next);
      notify2(tr("\u5907\u5FD8\u5F55\u8272\u677F\u4E0E\u72B6\u6001\u5DF2\u6062\u590D\u9ED8\u8BA4"));
    } catch (error) {
      notify2(errorText(error), "error");
    }
  };
  const doSaveConfig = async (form) => {
    if (!form.email.trim()) {
      setConfigError(tr("\u8BF7\u586B\u5199\u90AE\u7BB1\u5730\u5740"));
      return;
    }
    if (!form.imapHost.trim()) {
      setConfigError(tr("\u8BF7\u586B\u5199 IMAP \u670D\u52A1\u5668\uFF0C\u4F8B\u5982 imap.qq.com"));
      return;
    }
    const port = Number(form.imapPort);
    if (!Number.isFinite(port) || port < 1 || port > 65535) {
      setConfigError(tr("\u7AEF\u53E3\u5FC5\u987B\u662F 1\u201365535 \u7684\u6570\u5B57"));
      return;
    }
    setConfigError("");
    setBusy("config");
    try {
      const next = await saveConfig(formToPatch(form));
      applyState(next);
      setSettingsOpen(false);
      setWizardDismissed(true);
      window.localStorage.setItem("msn:auto-open", form.autoOpen ? "1" : "0");
      notify2(tr("\u914D\u7F6E\u5DF2\u4FDD\u5B58\uFF0C\u70B9\u300C\u62C9\u53D6\u90AE\u4EF6\u300D\u5F00\u59CB\u5BFC\u5165"));
    } catch (error) {
      setConfigError(errorText(error));
    } finally {
      setBusy(null);
    }
  };
  const doTestConfig = async (form) => {
    const result = await testConfig({
      email: form.email.trim(),
      imapHost: form.imapHost.trim(),
      imapPort: Number(form.imapPort),
      imapSecure: form.imapSecure,
      imapRejectUnauthorized: form.imapRejectUnauthorized,
      imapPassword: form.imapPassword.trim() || void 0,
      windowDays: Number(form.windowDays) || 3,
      maxMails: Number(form.maxMails) || 50,
      // 把表单里尚未保存的 LLM 设置也带上，让预览与真实拉取用同一种识别方式。
      llmEnabled: form.llmEnabled,
      llmBaseUrl: form.llmBaseUrl.trim(),
      llmModel: form.llmModel.trim(),
      llmApiKey: form.llmApiKey.trim() || void 0
    });
    if (result.ok) notify2(result.message || tr("\u8FDE\u63A5\u6210\u529F"));
    else notify2(result.error || tr("\u8FDE\u63A5\u5931\u8D25"), "error");
  };
  const doSeedDemo = async () => {
    setBusy("demo");
    try {
      const next = await seedDemo();
      applyState(next);
      setWizardDismissed(true);
      setSettingsOpen(false);
      notify2(tr("\u793A\u4F8B\u4FBF\u7B7E\u5DF2\u751F\u6210\uFF0C\u53EF\u4EE5\u76F4\u63A5\u4F53\u9A8C"));
    } catch (error) {
      notify2(errorText(error), "error");
    } finally {
      setBusy(null);
    }
  };
  const doResetDemo = async () => {
    setBusy("reset-demo");
    try {
      const next = await resetDemo();
      applyState(next);
      notify2(tr("\u793A\u4F8B\u4FBF\u7B7E\u5DF2\u6E05\u7406"));
    } catch (error) {
      notify2(errorText(error), "error");
    } finally {
      setBusy(null);
    }
  };
  const doResetAccount = async () => {
    if (!window.confirm(tr("\u65AD\u5F00\u90AE\u7BB1\u4F1A\u5220\u9664\u672C\u673A\u4FDD\u5B58\u7684\u5168\u90E8\u4FBF\u7B7E\u3001\u90AE\u4EF6\u65E5\u5FD7\u548C\u51ED\u636E\uFF0C\u4E14\u4E0D\u53EF\u6062\u590D\u3002\u786E\u5B9A\u7EE7\u7EED\uFF1F"))) return;
    setBusy("reset-account");
    try {
      const next = await resetAccount();
      applyState(next);
      setSettingsOpen(false);
      setWizardDismissed(false);
      notify2(tr("\u5DF2\u65AD\u5F00\u90AE\u7BB1\u5E76\u6E05\u7A7A\u672C\u5730\u6570\u636E"));
    } catch (error) {
      notify2(errorText(error), "error");
    } finally {
      setBusy(null);
    }
  };
  const doAddAccount = async (input) => {
    setBusy("accounts");
    try {
      applyState(await addAccount(input));
      notify2(tr("\u5DF2\u6DFB\u52A0\u8D26\u53F7\uFF0C\u4E0B\u6B21\u540C\u6B65\u4F1A\u4E00\u8D77\u62C9\u53D6"));
    } catch (error) {
      notify2(errorText(error), "error");
    } finally {
      setBusy(null);
    }
  };
  const doRemoveAccount = async (id) => {
    if (!window.confirm(tr("\u79FB\u9664\u8FD9\u4E2A\u8D26\u53F7\u540E\uFF0C\u4E0D\u4F1A\u518D\u62C9\u53D6\u5B83\u7684\u90AE\u4EF6\u3002\u786E\u5B9A\u79FB\u9664\uFF1F"))) return;
    setBusy("accounts");
    try {
      applyState(await removeAccount(id));
      notify2(tr("\u5DF2\u79FB\u9664\u8D26\u53F7"));
    } catch (error) {
      notify2(errorText(error), "error");
    } finally {
      setBusy(null);
    }
  };
  const doPatch = async (id, patch, rev) => {
    try {
      const next = await patchNote(id, patch, rev);
      applyState(next);
    } catch (error) {
      const stale = error.state;
      if (stale) applyState(stale);
      throw error;
    }
  };
  const doStatus = async (id, status, rev) => {
    await runAction(`status:${id}`, async () => setStatus(id, status, rev), status === "done" ? tr("\u5DF2\u5B8C\u6210\uFF0C\u4FBF\u7B7E\u79FB\u5230\u4E0B\u65B9\u6298\u53E0\u5206\u7EC4") : void 0);
  };
  const doBatchStatus = async (status) => {
    if (busy || selected.size === 0) return;
    setBusy("batch-status");
    try {
      let changed = 0;
      for (const id of selected) {
        const note = (state?.notes ?? []).find((item) => item.id === id);
        if (!note || note.status === status) continue;
        await setStatus(id, status, note.rev);
        changed++;
      }
      const next = await getState();
      if (next) applyState(next);
      notify2(tf("\u5DF2\u5C06 {n} \u5F20\u4FBF\u7B7E\u6539\u4E3A\u300C{status}\u300D", { n: changed, status: statusLabel(status) }));
      setSelected(/* @__PURE__ */ new Set());
      setBatchMode(false);
    } catch (error) {
      const stale = error.state;
      if (stale) applyState(stale);
      notify2(errorText(error), "error");
    } finally {
      setBusy(null);
    }
  };
  const doAdopt = async (id) => {
    await runAction(`adopt:${id}`, () => adoptProgress(id), tr("\u6700\u65B0\u8FDB\u5C55\u5DF2\u8FFD\u52A0\u5230\u63CF\u8FF0"));
  };
  const doDismissUpdate = async (id) => {
    await runAction(`dismiss:${id}`, () => dismissProgress(id), tr("\u5DF2\u5FFD\u7565\u672C\u6B21\u8FDB\u5C55\u63D0\u793A"));
  };
  const doDelete = (note) => {
    setConfirm({
      title: tr("\u5220\u9664\u8FD9\u5F20\u4FBF\u7B7E\uFF1F"),
      text: tf("\u300C{title}\u300D\u5C06\u4ECE\u4FBF\u7B7E\u5899\u79FB\u9664\uFF0C\u540C\u4E00\u90AE\u4EF6\u7EBF\u7A0B\u4E4B\u540E\u7684\u65B0\u884C\u52A8\u8981\u6C42\u4E5F\u4E0D\u4F1A\u81EA\u52A8\u91CD\u65B0\u51FA\u73B0\u3002\u5220\u9664\u540E 5 \u79D2\u5185\u53EF\u64A4\u9500\u3002", { title: note.title }),
      onConfirm: () => {
        setConfirm(null);
        void (async () => {
          setBusy(`delete:${note.id}`);
          try {
            const next = await deleteNote(note.id);
            applyState(next);
            setUndos(
              (current2) => [
                ...current2.filter((entry) => entry.id !== note.id),
                { id: note.id, title: note.title, until: Date.now() + 5e3 }
              ].slice(-3)
            );
            notify2(tr("\u4FBF\u7B7E\u5DF2\u5220\u9664"));
          } catch (error) {
            notify2(errorText(error), "error");
          } finally {
            setBusy(null);
          }
        })();
      }
    });
  };
  const doUndo = async (id) => {
    setUndos((current2) => current2.filter((entry) => entry.id !== id));
    await runAction(`undo:${id}`, () => restoreNote(id), tr("\u4FBF\u7B7E\u5DF2\u6062\u590D"));
  };
  const doPending = (item, action) => {
    void runAction(
      `pending:${item.id}`,
      () => decidePending(item.id, action),
      action === "accept" ? tr("\u5DF2\u91CD\u65B0\u6FC0\u6D3B\u8BE5\u90AE\u4EF6\u7EBF\u7A0B") : tr("\u5DF2\u5FFD\u7565\u8FD9\u6761\u65B0\u8FDB\u5C55")
    );
  };
  const doDeleteEmail = (item) => {
    setConfirm({
      title: tr("\u4ECE\u90AE\u4EF6\u52A8\u6001\u4E2D\u79FB\u9664\uFF1F"),
      text: tf("\u300C{subject}\u300D\u5C06\u4E0D\u518D\u663E\u793A\u5728\u90AE\u4EF6\u52A8\u6001\u5217\u8868\u91CC\u3002\u90AE\u7BB1\u91CC\u7684\u539F\u90AE\u4EF6\u548C\u5BF9\u5E94\u4FBF\u7B7E\u90FD\u4E0D\u4F1A\u88AB\u5220\u9664\u3002", { subject: item.subject || tr("(\u65E0\u4E3B\u9898)") }),
      onConfirm: () => {
        setConfirm(null);
        void runAction(
          `delete-email:${item.id}`,
          () => deleteEmailLog(item.id),
          tr("\u5DF2\u4ECE\u90AE\u4EF6\u52A8\u6001\u4E2D\u79FB\u9664")
        );
      }
    });
  };
  const focusNote = (id) => {
    setFilter("all");
    setFocused(id);
    setExpanded((current2) => /* @__PURE__ */ new Set([...current2, id]));
    window.setTimeout(() => {
      const element = document.querySelector(`[data-note-id="${cssEscape(id)}"]`);
      element?.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 80);
    window.setTimeout(() => setFocused(""), 2600);
  };
  const download = (format) => {
    const link = document.createElement("a");
    link.href = exportUrl(format);
    link.download = format === "json" ? "mail-sticky-notes.json" : "mail-sticky-notes.md";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setExportOpen(false);
  };
  const active = state?.notes ?? [];
  const done = state?.doneNotes ?? [];
  const configured = Boolean(state?.config.imapHost && state?.config.email);
  const visible = useMemo2(
    () => active.filter((note) => matchesFilter(note, filter === "done" ? "all" : filter) && matchesQuery(note, query)),
    [active, filter, query]
  );
  const visibleDone = useMemo2(
    () => done.filter((note) => matchesQuery(note, query)).sort((a, b) => b.doneAt.localeCompare(a.doneAt)),
    [done, query]
  );
  const showDone = filter === "done" || visibleDone.length > 0;
  const offline = !online || !reachable;
  const totalActive = active.length;
  useEffect2(() => {
    const onKey = (event) => {
      const target = event.target;
      const typing = Boolean(
        target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      );
      if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const input = document.querySelector("#msn-search");
        if (input) {
          event.preventDefault();
          input.focus();
          input.select();
        }
        return;
      }
      if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "Escape") {
        setKeyboardId("");
        return;
      }
      if (visible.length === 0) return;
      const current2 = visible.findIndex((note) => note.id === keyboardId);
      if (event.key === "j" || event.key === "ArrowDown") {
        event.preventDefault();
        setKeyboardId(visible[Math.min(visible.length - 1, current2 + 1)].id);
      } else if (event.key === "k" || event.key === "ArrowUp") {
        event.preventDefault();
        setKeyboardId(visible[Math.max(0, current2 - 1)].id);
      } else if (event.key === "Enter" && current2 >= 0) {
        event.preventDefault();
        setDetail(visible[current2]);
      } else if (event.key === "e" && current2 >= 0) {
        event.preventDefault();
        const note = visible[current2];
        void doStatus(note.id, note.status === "done" ? "todo" : "done", note.rev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, keyboardId, doStatus]);
  if (loading && !state) {
    return /* @__PURE__ */ React3.createElement("div", { className: "msn-root" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-loading" }, /* @__PURE__ */ React3.createElement(Spinner, null), tr("\u6B63\u5728\u52A0\u8F7D\u672C\u5730\u4FBF\u7B7E\u2026")));
  }
  if (!state && fatal) {
    return /* @__PURE__ */ React3.createElement("div", { className: "msn-root" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-error-screen" }, /* @__PURE__ */ React3.createElement(AlertIcon, { size: 28 }), /* @__PURE__ */ React3.createElement("div", { className: "title" }, tr("\u4FBF\u7B7E\u5899\u52A0\u8F7D\u5931\u8D25")), /* @__PURE__ */ React3.createElement("div", { className: "detail" }, fatal), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn primary", onClick: () => {
      setLoading(true);
      setFatal("");
      void refresh(false);
    } }, /* @__PURE__ */ React3.createElement(SyncIcon, { size: 14 }), tr("\u91CD\u8BD5"))));
  }
  if (!state) {
    return /* @__PURE__ */ React3.createElement("div", { className: "msn-root" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-loading" }, tr("\u6B63\u5728\u7B49\u5F85\u672C\u5730\u670D\u52A1\u2026")));
  }
  const showOnboarding = !state.config.onboarded && !wizardDismissed;
  return /* @__PURE__ */ React3.createElement("div", { className: "msn-root" }, /* @__PURE__ */ React3.createElement("header", { className: "msn-topbar" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-brand" }, /* @__PURE__ */ React3.createElement("span", { className: "msn-brand-mark" }, /* @__PURE__ */ React3.createElement(NoteIcon, { size: 19 })), /* @__PURE__ */ React3.createElement("div", { className: "msn-brand-text" }, hideBrandTitle ? null : /* @__PURE__ */ React3.createElement("div", { className: "msn-brand-title" }, tr("\u90AE\u4EF6\u4FBF\u7B7E")), /* @__PURE__ */ React3.createElement("div", { className: "msn-brand-sub" }, /* @__PURE__ */ React3.createElement(StatusPill, { sync: state.sync, online, reachable }), /* @__PURE__ */ React3.createElement("span", null, tr("\u6765\u6E90\uFF1AIMAP \u90AE\u7BB1"))))), /* @__PURE__ */ React3.createElement("div", { className: "msn-topbar-spacer" }), /* @__PURE__ */ React3.createElement(
    "span",
    {
      className: `msn-mode-chip ${state.sync.extractMode === "llm" && !state.sync.llmFallback ? "ai" : "rule"}`,
      title: state.sync.llmFallback ? tr("\u6700\u8FD1\u4E00\u6B21\u540C\u6B65\u4E2D\u5927\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u5DF2\u81EA\u52A8\u964D\u7EA7\u4E3A\u89C4\u5219\u6A21\u5F0F\uFF1B\u8BF7\u68C0\u67E5 API \u5730\u5740 / Key \u6216\u7A0D\u540E\u91CD\u8BD5") : state.sync.extractMode === "llm" ? tr("\u5F53\u524D\u4F7F\u7528\u5927\u6A21\u578B\u8BC6\u522B\u5F85\u529E\uFF1B\u8C03\u7528\u5931\u8D25\u65F6\u81EA\u52A8\u964D\u7EA7\u4E3A\u89C4\u5219\u6A21\u5F0F") : tr("\u5F53\u524D\u4F7F\u7528\u89C4\u5219\u6A21\u5F0F\uFF1A\u6309\u884C\u52A8\u8BCD\uFF08\u8BF7\u3001\u9EBB\u70E6\u3001\u9700\u8981\u3001reply\u3001deadline \u7B49\uFF09\u8BC6\u522B\u5F85\u529E\uFF0C\u4E0D\u8C03\u7528\u5927\u6A21\u578B")
    },
    state.sync.extractMode === "llm" && !state.sync.llmFallback ? /* @__PURE__ */ React3.createElement(SparkIcon, { size: 11 }) : /* @__PURE__ */ React3.createElement(AlertIcon, { size: 11 }),
    /* @__PURE__ */ React3.createElement("span", { className: "msn-mode-chip-text" }, state.sync.llmFallback ? tr("\u89C4\u5219\u6A21\u5F0F\uFF08\u964D\u7EA7\uFF09") : state.sync.extractMode === "llm" ? tr("\u5927\u6A21\u578B\u8BC6\u522B") : tr("\u89C4\u5219\u6A21\u5F0F"))
  ), /* @__PURE__ */ React3.createElement("div", { className: "msn-toolbar" }, /* @__PURE__ */ React3.createElement(
    "button",
    {
      type: "button",
      className: "msn-btn primary has-label",
      onClick: () => void doSync(),
      disabled: busy === "sync" || !configured,
      title: configured ? tr("\u4ECE\u90AE\u7BB1\u62C9\u53D6\u6700\u8FD1\u7684\u90AE\u4EF6\u5E76\u751F\u6210\u5F85\u529E") : tr("\u8BF7\u5148\u914D\u7F6E\u90AE\u7BB1")
    },
    busy === "sync" ? /* @__PURE__ */ React3.createElement(Spinner, null) : /* @__PURE__ */ React3.createElement(SyncIcon, { size: 14 }),
    /* @__PURE__ */ React3.createElement("span", { className: "msn-btn-label" }, busy === "sync" ? tr("\u62C9\u53D6\u4E2D") : tr("\u62C9\u53D6\u90AE\u4EF6"))
  ), /* @__PURE__ */ React3.createElement("div", { style: { position: "relative" } }, /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn", onClick: () => setExportOpen((value) => !value), title: tr("\u5BFC\u51FA\u4FBF\u7B7E") }, /* @__PURE__ */ React3.createElement(DownloadIcon, { size: 14 }), /* @__PURE__ */ React3.createElement("span", { className: "msn-btn-label" }, tr("\u5BFC\u51FA\u4FBF\u7B7E"))), exportOpen ? /* @__PURE__ */ React3.createElement(
    "div",
    {
      style: {
        position: "absolute",
        right: 0,
        top: 34,
        zIndex: 30,
        minWidth: 150,
        background: "var(--msn-card)",
        border: "1px solid var(--msn-line)",
        borderRadius: 8,
        padding: 4,
        boxShadow: "0 10px 28px rgba(15,23,42,.16)"
      }
    },
    /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-log-item", style: { margin: 0 }, onClick: () => download("markdown") }, /* @__PURE__ */ React3.createElement("div", { className: "msn-log-subject" }, tr("\u5BFC\u51FA Markdown")), /* @__PURE__ */ React3.createElement("div", { className: "msn-log-reason" }, tr("\u9002\u5408\u7C98\u8D34\u5230\u5468\u62A5 / \u6587\u6863"))),
    /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-log-item", style: { margin: 0 }, onClick: () => download("json") }, /* @__PURE__ */ React3.createElement("div", { className: "msn-log-subject" }, tr("\u5BFC\u51FA JSON")), /* @__PURE__ */ React3.createElement("div", { className: "msn-log-reason" }, tr("\u5305\u542B\u5168\u90E8\u5B57\u6BB5\uFF0C\u4FBF\u4E8E\u5907\u4EFD")))
  ) : null), /* @__PURE__ */ React3.createElement(
    "button",
    {
      type: "button",
      className: "msn-btn icon",
      onClick: () => {
        setConfigError("");
        setSettingsOpen(true);
      },
      title: tr("\u8BBE\u7F6E"),
      "aria-label": tr("\u8BBE\u7F6E")
    },
    /* @__PURE__ */ React3.createElement(SettingsIcon, { size: 15 })
  ))), /* @__PURE__ */ React3.createElement("div", { className: "msn-body" }, /* @__PURE__ */ React3.createElement(
    LeftRail,
    {
      state,
      closed: leftClosed,
      onToggle: () => setLeftClosed((value) => !value),
      onSync: () => void doSync(),
      busy,
      onSetup: () => {
        setConfigError("");
        setSettingsOpen(true);
      },
      onDemo: () => void doSeedDemo(),
      onFocusNote: focusNote,
      onPending: doPending,
      onOpenDetail: setDetail,
      onDeleteEmail: doDeleteEmail
    }
  ), /* @__PURE__ */ React3.createElement("section", { className: "msn-notes" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-notes-head" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-notes-head-content" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-notes-title-row" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-notes-title" }, tr("\u90AE\u4EF6\u5F85\u529E"), " ", /* @__PURE__ */ React3.createElement("small", null, tf("{n} \u5F20\u5F85\u5904\u7406", { n: totalActive })))), /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement("div", { className: "msn-filter", role: "tablist", "aria-label": tr("\u72B6\u6001\u7B5B\u9009") }, [
    ["all", tr("\u5168\u90E8"), totalActive],
    ["todo", tr("\u5F85\u529E"), state.stats.todo],
    ["in_progress", tr("\u8FDB\u884C\u4E2D"), state.stats.in_progress],
    ["done", tr("\u5DF2\u5B8C\u6210"), state.stats.done]
  ].map(([value, label, count]) => /* @__PURE__ */ React3.createElement(
    "button",
    {
      key: value,
      type: "button",
      className: filter === value ? "active" : "",
      onClick: () => setFilter(value),
      role: "tab",
      "aria-selected": filter === value
    },
    label,
    " ",
    count
  ))), /* @__PURE__ */ React3.createElement("div", { className: "msn-search" }, /* @__PURE__ */ React3.createElement(SearchIcon, { size: 14 }), /* @__PURE__ */ React3.createElement(
    "input",
    {
      id: "msn-search",
      value: query,
      onChange: (event) => setQuery(event.target.value),
      placeholder: tr("\u641C\u7D22\u4FBF\u7B7E"),
      "aria-label": tr("\u641C\u7D22\u4FBF\u7B7E")
    }
  ), query ? /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn ghost small icon", style: { width: 18, height: 18 }, onClick: () => setQuery(""), "aria-label": tr("\u6E05\u9664\u641C\u7D22") }, /* @__PURE__ */ React3.createElement(CloseIcon, { size: 11 })) : null), /* @__PURE__ */ React3.createElement(
    "button",
    {
      type: "button",
      className: `msn-btn small ${batchMode ? "primary" : ""}`,
      "aria-pressed": batchMode,
      title: tr("\u52FE\u9009\u591A\u5F20\u4FBF\u7B7E\u540E\u4E00\u6B21\u6539\u72B6\u6001"),
      onClick: () => {
        setBatchMode((value) => !value);
        setSelected(/* @__PURE__ */ new Set());
      }
    },
    batchMode ? tr("\u9000\u51FA\u6279\u91CF") : tr("\u6279\u91CF\u64CD\u4F5C")
  )))), /* @__PURE__ */ React3.createElement("div", { className: "msn-notes-main" }, /* @__PURE__ */ React3.createElement("div", { className: "msn-banners", style: { margin: "-14px -14px 14px" } }, offline ? /* @__PURE__ */ React3.createElement("div", { className: "msn-banner offline" }, /* @__PURE__ */ React3.createElement(WifiOffIcon, { size: 14 }), /* @__PURE__ */ React3.createElement("span", { className: "msn-banner-text" }, tr("\u5F53\u524D\u79BB\u7EBF\uFF1A\u5386\u53F2\u4FBF\u7B7E\u4ECD\u53EF\u67E5\u770B\u548C\u7F16\u8F91\u3002\u7F51\u7EDC\u6216\u672C\u5730\u670D\u52A1\u6062\u590D\u540E\u5373\u53EF\u91CD\u65B0\u62C9\u53D6\u90AE\u4EF6\u3002"))) : null, !offline && state.sync.sourceOk === false ? /* @__PURE__ */ React3.createElement("div", { className: "msn-banner error" }, /* @__PURE__ */ React3.createElement(AlertIcon, { size: 14 }), /* @__PURE__ */ React3.createElement("span", { className: "msn-banner-text" }, configured ? tf("\u90AE\u4EF6\u540C\u6B65\u5931\u8D25\uFF1A{error}", { error: trServer(state.sync.lastError) || tr("\u8BF7\u68C0\u67E5\u90AE\u7BB1\u914D\u7F6E\u540E\u91CD\u8BD5") }) : tr("\u5C1A\u672A\u914D\u7F6E\u90AE\u7BB1\uFF1A\u8BF7\u5728\u8BBE\u7F6E\u91CC\u586B\u5199 IMAP \u670D\u52A1\u5668\u548C\u5E94\u7528\u4E13\u7528\u5BC6\u7801")), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", onClick: () => setSettingsOpen(true) }, tr("\u53BB\u8BBE\u7F6E"))) : null, transientError ? /* @__PURE__ */ React3.createElement("div", { className: "msn-banner error" }, /* @__PURE__ */ React3.createElement(AlertIcon, { size: 14 }), /* @__PURE__ */ React3.createElement("span", { className: "msn-banner-text" }, tf("\u672C\u5730\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u8FBE\uFF1A{error}", { error: transientError })), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", onClick: () => void refresh(true, true) }, tr("\u91CD\u8BD5"))) : null, state.sync.lastError && state.sync.sourceOk ? /* @__PURE__ */ React3.createElement("div", { className: "msn-banner error" }, /* @__PURE__ */ React3.createElement(AlertIcon, { size: 14 }), /* @__PURE__ */ React3.createElement("span", { className: "msn-banner-text" }, trServer(state.sync.lastError))) : null), batchMode ? /* @__PURE__ */ React3.createElement("div", { className: "msn-batch-bar" }, /* @__PURE__ */ React3.createElement("span", null, tf("\u5DF2\u9009 {count} \u5F20", { count: selected.size })), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", onClick: () => setSelected(new Set(visible.map((n) => n.id))), disabled: busy !== null }, tr("\u5168\u9009\u672C\u9875")), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", onClick: () => setSelected(/* @__PURE__ */ new Set()), disabled: busy !== null || selected.size === 0 }, tr("\u6E05\u7A7A")), /* @__PURE__ */ React3.createElement("span", { className: "msn-notes-spacer" }), /* @__PURE__ */ React3.createElement("select", { className: "msn-select", style: { width: 96 }, value: batchStatus, onChange: (event) => setBatchStatus(event.target.value), "aria-label": tr("\u6279\u91CF\u76EE\u6807\u72B6\u6001") }, /* @__PURE__ */ React3.createElement("option", { value: "todo" }, tr("\u5F85\u529E")), /* @__PURE__ */ React3.createElement("option", { value: "in_progress" }, tr("\u8FDB\u884C\u4E2D")), /* @__PURE__ */ React3.createElement("option", { value: "done" }, tr("\u5DF2\u5B8C\u6210"))), /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn primary small", onClick: () => void doBatchStatus(batchStatus), disabled: busy !== null || selected.size === 0 }, tr("\u5E94\u7528"))) : null, visible.length === 0 ? query || filter !== "all" ? /* @__PURE__ */ React3.createElement("div", { className: "msn-empty", style: { minHeight: 200 } }, /* @__PURE__ */ React3.createElement(SearchIcon, { size: 24 }), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-title" }, tr("\u6CA1\u6709\u5339\u914D\u7684\u4FBF\u7B7E")), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-text" }, tr("\u8BD5\u8BD5\u5207\u6362\u72B6\u6001\u7B5B\u9009\uFF0C\u6216\u6E05\u7A7A\u641C\u7D22\u5173\u952E\u8BCD\u3002")), /* @__PURE__ */ React3.createElement("div", { className: "msn-empty-actions" }, /* @__PURE__ */ React3.createElement("button", { type: "button", className: "msn-btn small", onClick: () => {
    setFilter("all");
    setQuery("");
  } }, tr("\u6E05\u9664\u7B5B\u9009")))) : /* @__PURE__ */ React3.createElement(
    EmptyState,
    {
      configured,
      onSetup: () => setSettingsOpen(true),
      onDemo: () => void doSeedDemo(),
      onSync: () => void doSync(),
      syncing: busy === "sync"
    }
  ) : /* @__PURE__ */ React3.createElement("div", { className: "msn-grid" }, visible.map((note) => /* @__PURE__ */ React3.createElement(
    NoteCard,
    {
      key: note.id,
      note,
      highlighted: highlights.has(note.id),
      focused: focused === note.id || keyboardId === note.id,
      busy,
      batchMode,
      selected: selected.has(note.id),
      onToggleSelect: (id) => setSelected((current2) => {
        const next = new Set(current2);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      }),
      onBusy: setBusy,
      onPatch: doPatch,
      onStatus: doStatus,
      onDelete: doDelete,
      onAdopt: doAdopt,
      onDismiss: doDismissUpdate,
      onOpenMail: setDetail,
      onToast: notify2
    }
  ))), showDone ? /* @__PURE__ */ React3.createElement("details", { className: "msn-done", open: filter === "done" }, /* @__PURE__ */ React3.createElement("summary", null, /* @__PURE__ */ React3.createElement("span", { className: "chev" }, /* @__PURE__ */ React3.createElement(ChevronIcon, { size: 13 })), tr("\u5DF2\u5B8C\u6210"), /* @__PURE__ */ React3.createElement("span", { className: "msn-count" }, done.length), /* @__PURE__ */ React3.createElement("span", { style: { fontWeight: 400, color: "var(--msn-faint)", fontSize: 11 } }, filter === "done" ? tr("\uFF08\u5F53\u524D\u7B5B\u9009\uFF1A\u5DF2\u5B8C\u6210\uFF09") : tr("\u4E0D\u5360\u7528\u4E3B\u89C6\u7EBF\uFF0C\u70B9\u51FB\u5C55\u5F00"))), visibleDone.length === 0 ? /* @__PURE__ */ React3.createElement("div", { className: "msn-left-empty", style: { marginTop: 8 } }, tr("\u6CA1\u6709\u5DF2\u5B8C\u6210\u7684\u4FBF\u7B7E\u3002")) : /* @__PURE__ */ React3.createElement("div", { className: "msn-grid" }, visibleDone.map((note) => /* @__PURE__ */ React3.createElement(
    NoteCard,
    {
      key: note.id,
      note,
      highlighted: highlights.has(note.id),
      focused: focused === note.id || keyboardId === note.id,
      busy,
      onBusy: setBusy,
      onPatch: doPatch,
      onStatus: doStatus,
      onDelete: doDelete,
      onAdopt: doAdopt,
      onDismiss: doDismissUpdate,
      onOpenMail: setDetail,
      onToast: notify2
    }
  )))) : null))), showOnboarding ? /* @__PURE__ */ React3.createElement(
    Onboarding,
    {
      config: state.config,
      busy,
      error: configError,
      onSubmit: (form) => void doSaveConfig(form),
      onTest: doTestConfig,
      onDemo: () => void doSeedDemo(),
      onDismiss: () => setWizardDismissed(true)
    }
  ) : null, settingsOpen ? /* @__PURE__ */ React3.createElement(
    SettingsDialog,
    {
      config: state.config,
      busy,
      error: configError,
      boardColors: boardPalette,
      boardStatuses,
      onRestoreBoardDefaults: () => void doRestoreBoardDefaults(),
      onSubmit: (form) => void doSaveConfig(form),
      onTest: doTestConfig,
      onCancel: () => {
        setSettingsOpen(false);
        setConfigError("");
      },
      onDemo: () => void doSeedDemo(),
      onResetDemo: () => void doResetDemo(),
      onResetAccount: () => void doResetAccount(),
      onAddAccount: doAddAccount,
      onRemoveAccount: doRemoveAccount,
      onToast: notify2
    }
  ) : null, detail ? /* @__PURE__ */ React3.createElement(MailDetailDialog, { note: detail, onClose: () => setDetail(null), onToast: notify2 }) : null, confirm ? /* @__PURE__ */ React3.createElement(ConfirmDialog, { confirm, onCancel: () => setConfirm(null) }) : null, undos.length ? /* @__PURE__ */ React3.createElement("div", { className: "msn-undo-stack", role: "status" }, undos.map((entry) => /* @__PURE__ */ React3.createElement("div", { className: "msn-undo", key: entry.id }, /* @__PURE__ */ React3.createElement("span", { className: "grow" }, tf("\u5DF2\u5220\u9664\u300C{title}\u300D", { title: entry.title })), /* @__PURE__ */ React3.createElement("button", { type: "button", onClick: () => void doUndo(entry.id) }, tf("\u64A4\u9500\uFF08{s}s\uFF09", { s: Math.max(0, Math.ceil((entry.until - Date.now()) / 1e3)) }))))) : null, toast ? /* @__PURE__ */ React3.createElement("div", { className: `msn-toast ${toast.kind === "error" ? "error" : ""}`, role: "status" }, toast.text) : null);
}
function ensureStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById("mail-sticky-notes-style")) return;
  const style = document.createElement("style");
  style.id = "mail-sticky-notes-style";
  style.textContent = CSS;
  document.head.appendChild(style);
}
function colorLuminance(value) {
  const text = value.trim();
  if (!text || /transparent/i.test(text)) return null;
  let r = 0;
  let g = 0;
  let b = 0;
  const hex = /^#([0-9a-f]{3,8})$/i.exec(text);
  if (hex) {
    let h = hex[1];
    if (h.length === 3 || h.length === 4) h = h.split("").map((c) => c + c).join("");
    r = parseInt(h.slice(0, 2), 16);
    g = parseInt(h.slice(2, 4), 16);
    b = parseInt(h.slice(4, 6), 16);
  } else {
    const match = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+))?\s*\)/i.exec(text);
    if (!match) return null;
    if (match[4] !== void 0 && Number(match[4]) === 0) return null;
    r = Number(match[1]);
    g = Number(match[2]);
    b = Number(match[3]);
  }
  if ([r, g, b].some((n) => !Number.isFinite(n))) return null;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}
function syncDarkTheme() {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const rootStyle = getComputedStyle(root);
  const candidates = [
    rootStyle.getPropertyValue("--dsw-alias-bg-base"),
    rootStyle.getPropertyValue("--dsw-alias-bg-primary"),
    rootStyle.getPropertyValue("--dsw-alias-bg"),
    getComputedStyle(document.body).backgroundColor
  ];
  let dark = false;
  for (const candidate of candidates) {
    const luminance = colorLuminance(candidate);
    if (luminance !== null) {
      dark = luminance < 0.5;
      break;
    }
  }
  root.classList.toggle("msn-dark", dark);
}
function watchDarkTheme() {
  if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
  syncDarkTheme();
  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    window.setTimeout(() => {
      queued = false;
      syncDarkTheme();
    }, 60);
  };
  const observer = new MutationObserver(schedule);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["style", "class", "data-theme", "data-mode", "aria-theme"]
  });
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["style", "class", "data-theme", "data-mode"]
  });
  if (typeof window.matchMedia === "function") {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", schedule);
  }
}
var inject = ["slots", "layout", "locale"];
function apply(ctx) {
  ensureStyles();
  watchDarkTheme();
  ctx.effect(() => bindLocale(ctx.locale), "mail-sticky-notes: locale");
  ctx.slots.inject("main", function() {
    return ctx.slots.register(
      // 标签用 thunk：侧边栏/主面板在每次渲染时按当前语言取名称。
      { name: "main", key: "mail-sticky-notes", label: () => tr("\u90AE\u4EF6\u4FBF\u7B7E") },
      function MainPanel() {
        return /* @__PURE__ */ React3.createElement(ErrorBoundary, null, /* @__PURE__ */ React3.createElement(App, null));
      }
    );
  });
  ctx.slots.inject("sidebar.panellist", function() {
    return ctx.slots.register(
      { name: "sidebar.panellist", id: "mail-sticky-notes", order: 12, label: () => tr("\u90AE\u4EF6\u4FBF\u7B7E") },
      function SidebarEntry(props) {
        return /* @__PURE__ */ React3.createElement(NoteIcon, { size: props.size, className: props.active ? "msn-active-icon" : void 0 });
      }
    );
  });
  ctx.effect(() => {
    const timer = window.setTimeout(() => {
      if (window.localStorage.getItem("msn:auto-open") === "0") return;
      if (window.localStorage.getItem("msn:auto-opened") === "1") return;
      try {
        ctx.layout.selectPanel("mail-sticky-notes");
        window.localStorage.setItem("msn:auto-opened", "1");
      } catch {
      }
    }, 900);
    return () => window.clearTimeout(timer);
  });
}
  return module.exports;
},
});
